import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const fixture = JSON.parse(await readFile('C:/Workspace/videobelajar/data/course-catalog.json', 'utf8'));
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9237',
  '--user-data-dir=C:/Workspace/videobelajar_artifacts/edge-cdp-m1-wp07', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60; i++) {
  try {
    const response = await fetch('http://127.0.0.1:9237/json/new?about:blank', { method: 'PUT' });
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
const requests = [];
function command(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
ws.onmessage = async (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
  if (message.method === 'Fetch.requestPaused') {
    const { requestId, request } = message.params;
    if (request.url.endsWith('/data/course-catalog.json') && override) {
      if (override.status === 404) await command('Fetch.fulfillRequest', { requestId, responseCode: 404 });
      else await command('Fetch.fulfillRequest', { requestId, responseCode: 200,
        responseHeaders: [{ name: 'content-type', value: 'application/json' }],
        body: Buffer.from(override.body).toString('base64') });
    } else await command('Fetch.continueRequest', { requestId });
    return;
  }
  if (!message.id) return;
  const handlers = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) handlers.reject(new Error(JSON.stringify(message.error)));
  else handlers.resolve(message.result);
};
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function scenario(name, width, height, response, screenshot = false) {
  override = response;
  requests.length = 0;
  await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await command('Page.navigate', { url: `http://127.0.0.1:8765/?case=${name}` });
  let observed;
  for (let i = 0; i < 80; i++) {
    observed = await evaluate(`(() => ({
      status:document.querySelector('#catalog-status')?.textContent,
      tabs:[...document.querySelectorAll('.course-tab')].map(e=>({id:e.dataset.categoryId,label:e.textContent})),
      cards:[...document.querySelectorAll('.course-card')].map(e=>({id:e.dataset.courseId,kategori:e.dataset.kategori,mobileOrder:Number(e.dataset.mobileOrder),title:e.querySelector('.course-title')?.textContent,description:e.querySelector('.course-description')?.textContent,cover:e.querySelector('.course-cover')?.getAttribute('src'),instructor:e.querySelector('.course-instructor strong')?.textContent,instructorRole:e.querySelector('.course-instructor span')?.textContent,avatar:e.querySelector('.instructor-avatar')?.getAttribute('src'),rating:e.querySelector('.course-rating')?.getAttribute('aria-label'),price:e.querySelector('.course-price')?.textContent})),
      visualOrder:[...document.querySelectorAll('.course-card')].sort((a,b)=>Number(getComputedStyle(a).order)-Number(getComputedStyle(b).order)).map(e=>e.dataset.courseId),
      images:[...document.querySelectorAll('.course-card img')].map(e=>({src:e.getAttribute('src'),loaded:e.complete&&e.naturalWidth>0})),
      documentWidth:document.documentElement.scrollWidth,viewport:innerWidth,
      handoff:!!document.querySelector('.course-card[data-course-id][data-kategori][data-mobile-order]')
    }))()`);
    if (observed && observed.status !== 'Memuat koleksi course…' &&
        (observed.cards.length || observed.status)) break;
    await delay(100);
  }
  for (let i = 0; i < 30 && observed.images.some(image => !image.loaded); i++) {
    await delay(100);
    observed.images = await evaluate(`[...document.querySelectorAll('.course-card img')].map(e=>({src:e.getAttribute('src'),loaded:e.complete&&e.naturalWidth>0}))`);
  }
  if (screenshot) {
    const shot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    await writeFile(new URL(`./${name}.png`, import.meta.url), Buffer.from(shot.data, 'base64'));
  }
  return { ...observed, requests: requests.filter(url => url.includes('course-catalog.json')) };
}
try {
  await command('Page.enable'); await command('Runtime.enable'); await command('Network.enable');
  await command('Fetch.enable', { patterns: [{ urlPattern: '*course-catalog.json', requestStage: 'Request' }] });
  const results = {
    desktop: await scenario('desktop', 1440, 900, null, true),
    mobile: await scenario('mobile', 390, 844, null, true),
    empty: await scenario('empty', 390, 844, { body: JSON.stringify({ categories: fixture.categories, courses: [] }) }, true),
    missing: await scenario('missing', 390, 844, { status: 404 }, true),
    malformed: await scenario('malformed', 390, 844, { body: '{broken' }),
    invalidReference: await scenario('invalid-reference', 390, 844, { body: JSON.stringify({ ...fixture, courses: [{ ...fixture.courses[0], kategori: 'unknown' }] }) }),
    invalidAsset: await scenario('invalid-asset', 390, 844, { body: JSON.stringify({ ...fixture, courses: [{ ...fixture.courses[0], cover: 'assets/missing.jpg' }] }) }),
  };
  const ids = fixture.courses.map(c => c.id);
  const mobileIds = [...fixture.courses].sort((a,b) => a.mobileOrder-b.mobileOrder).map(c => c.id);
  await writeFile(new URL('./observations.json', import.meta.url), JSON.stringify(results, null, 2));
  const traced = results.desktop.cards.every((card, i) => {
    const course = fixture.courses[i];
    return card.id === course.id && card.kategori === course.kategori && card.mobileOrder === course.mobileOrder &&
      card.title === course.title && card.description === course.description && card.cover === `/${course.cover}` &&
      card.instructor === course.instructorName && card.instructorRole === course.instructorRole &&
      card.avatar === `/${course.instructorAvatar}` && card.rating === `${course.rating} dari 5, ${course.reviewCount} ulasan` &&
      card.price === course.priceLabel;
  });
  if (results.desktop.tabs.length !== 5 || results.desktop.cards.length !== 9 || !traced ||
      JSON.stringify(results.desktop.tabs) !== JSON.stringify(fixture.categories.map(c=>({id:c.id,label:c.label}))) ||
      JSON.stringify(results.desktop.cards.map(c=>c.id)) !== JSON.stringify(ids) ||
      JSON.stringify(results.mobile.visualOrder) !== JSON.stringify(mobileIds) ||
      results.desktop.images.some(i=>!i.loaded) || results.mobile.images.some(i=>!i.loaded) ||
      results.desktop.documentWidth > 1440 || results.mobile.documentWidth > 390 ||
      results.desktop.requests.length !== 1 || results.mobile.requests.length !== 1 ||
      !results.desktop.handoff ||
      results.empty.cards.length || !results.empty.status.includes('Belum ada') ||
      ['missing','malformed','invalidReference','invalidAsset'].some(key => results[key].cards.length || !results[key].status.includes('tidak dapat'))) throw new Error('Catalog observation failed');
  console.log('PASS: desktop/mobile catalog, order, assets, empty and error scenarios');
} finally {
  ws.close(); edge.kill();
}
