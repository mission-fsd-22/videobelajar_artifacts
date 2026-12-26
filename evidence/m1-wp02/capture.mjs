import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const edge = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9228',
  '--user-data-dir=C:\\Workspace\\videobelajar_artifacts\\edge-cdp-m1-wp02', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 40; i++) {
  try {
    const response = await fetch('http://127.0.0.1:9228/json/new?about:blank', { method: 'PUT' });
    if (response.ok) { target = await response.json(); break; }
  } catch {}
  await delay(250);
}
if (!target) throw new Error('Edge CDP did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let nextId = 1;
const pending = new Map();
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const handlers = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) handlers.reject(new Error(JSON.stringify(message.error)));
  else handlers.resolve(message.result);
};
function command(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function navigate(path) {
  await command('Page.navigate', { url: `http://127.0.0.1:8765${path}` });
  for (let i = 0; i < 40; i++) {
    if (await evaluate('document.readyState') === 'complete') return;
    await delay(100);
  }
  throw new Error(`Page did not load: ${path}`);
}
async function capture(page, width, height) {
  await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await navigate(`/${page}`);
  const observation = await evaluate(`(() => {
    const form = document.querySelector('form');
    return {url:location.href, title:document.title, viewport:[innerWidth,innerHeight],
      documentWidth:document.documentElement.scrollWidth, documentHeight:document.documentElement.scrollHeight,
      logo:document.querySelector('.brand img')?.getAttribute('src'),
      fields:[...form.elements].filter(e=>e.name).map(e=>({name:e.name,type:e.type,label:document.querySelector('label[for="'+e.id+'"]')?.textContent.trim(),required:e.required,value:e.value,options:e.options?[...e.options].map(o=>o.value):undefined})),
      links:[...document.querySelectorAll('a')].map(a=>({text:a.textContent.trim(),href:a.getAttribute('href')})),
      actions:[...form.querySelectorAll('button')].map(b=>({text:b.textContent.trim(),type:b.type,disabled:b.getAttribute('aria-disabled')})),
      assets:[...document.images].map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0})),
      storage:{local:localStorage.length,session:sessionStorage.length}
    };
  })()`);
  const screenshot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  await writeFile(new URL(`./${page}-${width}.png`, import.meta.url), Buffer.from(screenshot.data, 'base64'));
  return observation;
}
async function key(name, code, keyCode) {
  await command('Input.dispatchKeyEvent', {type:'rawKeyDown',key:name,code,windowsVirtualKeyCode:keyCode,nativeVirtualKeyCode:keyCode});
  await command('Input.dispatchKeyEvent', {type:'keyUp',key:name,code,windowsVirtualKeyCode:keyCode,nativeVirtualKeyCode:keyCode});
}
try {
  await command('Page.enable');
  await command('Runtime.enable');
  const results = {};
  for (const width of [1440, 390]) {
    for (const page of ['login','register']) {
      results[`${page}-${width}`] = await capture(page, width, 900);
      if (page === 'register') {
        await evaluate(`document.querySelector('#register-gender').focus()`);
        await key('ArrowDown', 'ArrowDown', 40);
        results[`genderKeyboard-${width}`] = await evaluate(`({value:document.querySelector('#register-gender').value,selectedIndex:document.querySelector('#register-gender').selectedIndex})`);
      }
    }
  }
  await evaluate(`document.querySelector('#register-form .account-primary').click()`);
  results.registerSubmit = await evaluate(`({url:location.href,storage:[localStorage.length,sessionStorage.length],success:!!document.querySelector('[role="status"],.success'),formPresent:!!document.querySelector('#register-form')})`);
  await evaluate(`document.querySelector('.account-secondary').click()`);
  await delay(250);
  results.registerToLogin = await evaluate('location.href');
  await evaluate(`document.querySelector('#login-form .account-primary').click()`);
  results.loginSubmit = await evaluate(`({url:location.href,storage:[localStorage.length,sessionStorage.length],success:!!document.querySelector('[role="status"],.success'),formPresent:!!document.querySelector('#login-form')})`);
  await evaluate(`document.querySelector('.account-secondary').click()`);
  await delay(250);
  results.loginToRegister = await evaluate('location.href');
  await evaluate(`document.querySelector('.brand').click()`);
  await delay(250);
  results.registerToHome = await evaluate('location.href');
  await evaluate(`document.querySelector('.menu-toggle').click()`);
  await evaluate(`document.querySelector('#public-links a[href="/login"]').click()`);
  await delay(250);
  results.homeToLogin = await evaluate('location.href');
  await evaluate(`document.querySelector('.brand').click()`);
  await delay(250);
  await evaluate(`document.querySelector('.menu-toggle').click()`);
  await evaluate(`document.querySelector('#public-links a[href="/register"]').click()`);
  await delay(250);
  results.homeToRegister = await evaluate('location.href');
  await writeFile(new URL('./observations.json', import.meta.url), JSON.stringify(results, null, 2));
  for (const width of [1440,390]) {
    for (const page of ['login','register']) {
      const view = results[`${page}-${width}`];
      if (view.documentWidth>width || !view.assets.every(a=>a.loaded) || view.storage.local || view.storage.session) throw new Error(`${page}-${width}: overflow, asset, or storage failure`);
      if (view.fields.some(f=>!f.label || (f.name !== 'gender' && f.value !== ''))) throw new Error(`${page}-${width}: field contract failure`);
    }
    const gender = results[`register-${width}`].fields.find(f=>f.name==='gender');
    if (!gender.required || gender.value!=='Wanita' || gender.options.join(',')!=='Wanita,Pria' || results[`genderKeyboard-${width}`].value!=='Pria') throw new Error(`Gender contract failed at ${width}`);
  }
  if (results.registerSubmit.success || results.loginSubmit.success || !results.registerSubmit.formPresent || !results.loginSubmit.formPresent || results.registerSubmit.storage.some(Boolean) || results.loginSubmit.storage.some(Boolean)) throw new Error('Deferred submit contract failed');
  for (const [name,route] of [['registerToLogin','/login/'],['loginToRegister','/register/'],['registerToHome','/'],['homeToLogin','/login/'],['homeToRegister','/register/']]) if (!results[name].endsWith(route)) throw new Error(`Navigation failed: ${name}`);
  process.stdout.write(JSON.stringify(results, null, 2));
} finally { ws.close(); edge.kill(); }
