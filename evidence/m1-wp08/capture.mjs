import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const fixture = JSON.parse(await readFile('C:/Workspace/videobelajar/data/course-catalog.json', 'utf8'));
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9238',
  '--user-data-dir=C:/Users/ASUS/AppData/Local/Temp/edge-cdp-m1-wp08', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 80; i++) {
  try {
    const response = await fetch('http://127.0.0.1:9238/json/new?about:blank', { method: 'PUT' });
    if (response.ok) { target = await response.json(); break; }
  } catch {}
  await delay(250);
}
if (!target) throw new Error('Edge CDP did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let nextId = 1;
const pending = new Map();
let override = null;
function command(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
ws.onmessage = async event => {
  const message = JSON.parse(event.data);
  if (message.method === 'Fetch.requestPaused') {
    const { requestId, request } = message.params;
    if (request.url.endsWith('/data/course-catalog.json') && override) {
      if (override.status === 404) await command('Fetch.fulfillRequest', { requestId, responseCode: 404 });
      else await command('Fetch.fulfillRequest', { requestId, responseCode: 200,
        responseHeaders: [{ name: 'content-type', value: 'application/json' }],
        body: Buffer.from(JSON.stringify(override)).toString('base64') });
    } else await command('Fetch.continueRequest', { requestId });
    return;
  }
  if (!message.id) return;
  const handler = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) handler.reject(new Error(JSON.stringify(message.error)));
  else handler.resolve(message.result);
};
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
const state = () => evaluate(`(() => ({
  tabs:[...document.querySelectorAll('.course-tab')].map(e=>({id:e.dataset.categoryId,pressed:e.getAttribute('aria-pressed'),current:e.getAttribute('aria-current')})),
  cards:[...document.querySelectorAll('.course-card')].map(e=>({id:e.dataset.courseId,kategori:e.dataset.kategori,mobileOrder:Number(e.dataset.mobileOrder)})),
  visible:[...document.querySelectorAll('.course-card')].filter(e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'}).sort((a,b)=>Number(getComputedStyle(a).order)-Number(getComputedStyle(b).order)).map(e=>e.dataset.courseId),
  status:document.querySelector('#catalog-status')?.textContent,
  focused:document.activeElement?.dataset?.categoryId,
  width:document.documentElement.scrollWidth,
  viewport:innerWidth
}))()`);
async function ready() {
  for (let i = 0; i < 100; i++) {
    const result = await state();
    if (result.cards.length || (result.status && result.status !== 'Memuat koleksi course…')) return result;
    await delay(100);
  }
  throw new Error('catalog did not settle');
}
async function select(id) {
  await evaluate(`document.querySelector('.course-tab[data-category-id="${id}"]').click()`);
  return state();
}
function assert(value, message) { if (!value) throw new Error(message); }
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
async function screenshot(name) {
  const shot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  await writeFile(new URL(`./${name}.png`, import.meta.url), Buffer.from(shot.data, 'base64'));
}
const observations = {};
try {
  await command('Page.enable'); await command('Runtime.enable');
  await command('Fetch.enable', { patterns: [{ urlPattern: '*course-catalog.json', requestStage: 'Request' }] });
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    override = null;
    await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await command('Page.navigate', { url: `http://127.0.0.1:8765/?case=${name}` });
    const log = { initial: await ready(), categories: {} };
    const source = () => evaluate(`import('/main.js').then(({catalogState})=>({categories:catalogState.categories,courses:catalogState.courses,cardIds:catalogState.cards.map(c=>c.dataset.courseId)}))`);
    log.sourceBefore = await source();
    const expected = courses => name === 'mobile' ? [...courses].sort((a,b)=>a.mobileOrder-b.mobileOrder).map(c=>c.id) : courses.map(c=>c.id);
    assert(same(log.initial.visible, expected(fixture.courses)), `${name} initial order`);
    for (const category of fixture.categories.slice(1)) {
      const result = await select(category.id);
      log.categories[category.id] = result;
      assert(same(result.visible, expected(fixture.courses.filter(c=>c.kategori===category.id))), `${name} ${category.id} order`);
      assert(result.cards.every(c=>c.kategori===category.id), `${name} unrelated card`);
      assert(result.tabs.filter(t=>t.pressed==='true'&&t.current==='true').map(t=>t.id).join()===category.id, `${name} selected indication`);
    }
    log.selectedCapture = await select('pemasaran');
    await screenshot(`${name}-selected`);
    log.restored = await select('semua-kelas');
    assert(same(log.restored.visible, expected(fixture.courses)), `${name} restore`);
    assert(log.restored.tabs.filter(t=>t.pressed==='true').map(t=>t.id).join()==='semua-kelas', `${name} restore selected`);
    assert(log.restored.width<=width, `${name} overflow`);
    await screenshot(`${name}-restored`);
    await evaluate(`document.querySelector('.course-tab[data-category-id="desain"]').focus()`);
    await command('Input.dispatchKeyEvent', { type:'rawKeyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13 });
    await command('Input.dispatchKeyEvent', { type:'char', text:'\r', unmodifiedText:'\r', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
    await command('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13 });
    await delay(100);
    log.keyboard = await state();
    assert(log.keyboard.focused==='desain' && log.keyboard.tabs.find(t=>t.id==='desain').pressed==='true', `${name} keyboard ${JSON.stringify(log.keyboard)}`);
    await evaluate(`document.querySelector('.course-tab[data-category-id="desain"]').dataset.categoryId='unknown'; document.querySelector('.course-tab[data-category-id="unknown"]').click()`);
    log.unknown = await state();
    assert(same(log.unknown.visible, log.keyboard.visible) && log.unknown.tabs.find(t=>t.id==='unknown').pressed==='true', `${name} unknown transition`);
    log.sourceAfter = await source();
    assert(same(log.sourceBefore, log.sourceAfter) && same(log.sourceAfter.courses, fixture.courses) && same(log.sourceAfter.categories, fixture.categories), `${name} source mutation`);
    observations[name] = log;
  }
  override = { categories: [...fixture.categories, { id:'tanpa-course', label:'Tanpa Course' }], courses:fixture.courses };
  await command('Page.navigate', { url:'http://127.0.0.1:8765/?case=no-match' });
  await ready();
  observations.noMatch = { selected:await select('tanpa-course'), repeated:await select('tanpa-course') };
  assert(!observations.noMatch.selected.cards.length && observations.noMatch.selected.status.includes('Belum ada course dalam kategori'), 'no-match state');
  assert(same(observations.noMatch.selected, observations.noMatch.repeated), 'repeated selection');
  await evaluate(`document.querySelector('.course-tab[data-category-id="tanpa-course"]').scrollIntoView({block:'nearest',inline:'nearest'})`);
  await screenshot('no-match');
  override = { status:404 };
  await command('Page.navigate', { url:'http://127.0.0.1:8765/?case=failed-load' });
  observations.failedLoad = await ready();
  assert(!observations.failedLoad.tabs.length && !observations.failedLoad.cards.length && observations.failedLoad.status.includes('tidak dapat dimuat'), 'failed-load state');
  await writeFile(new URL('./observations.json', import.meta.url), JSON.stringify(observations, null, 2));
  console.log('PASS: all tabs, desktop/mobile order, restore, keyboard, no-match, repeated, unknown and failed-load');
} finally {
  ws.close(); edge.kill();
}
