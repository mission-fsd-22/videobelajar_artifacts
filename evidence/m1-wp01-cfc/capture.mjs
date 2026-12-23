import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const edge = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless', '--disable-gpu', '--no-sandbox',
  '--remote-debugging-port=9228',
  '--user-data-dir=C:\\Users\\ASUS\\AppData\\Local\\Temp\\edge-cdp-m1-wp01-cfc',
  'about:blank',
], { stdio: 'ignore' });

async function target() {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const response = await fetch('http://127.0.0.1:9228/json/new?about:blank', { method: 'PUT' });
      if (response.ok) return response.json();
    } catch {}
    await delay(250);
  }
  throw new Error('Edge CDP did not start');
}

const page = await target();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let nextId = 1;
const pending = new Map();
const requests = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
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
async function ready() {
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await evaluate('document.readyState') === 'complete') return;
    await delay(100);
  }
  throw new Error('Page did not load');
}
async function key(keyName) {
  const virtualKey = keyName === 'Enter' ? 13 : 9;
  const text = keyName === 'Enter' ? '\r' : '';
  await command('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: keyName, code: keyName, windowsVirtualKeyCode: virtualKey, nativeVirtualKeyCode: virtualKey, text });
  if (text) await command('Input.dispatchKeyEvent', { type: 'char', key: keyName, code: keyName, windowsVirtualKeyCode: virtualKey, nativeVirtualKeyCode: virtualKey, text });
  await command('Input.dispatchKeyEvent', { type: 'keyUp', key: keyName, code: keyName, windowsVirtualKeyCode: virtualKey, nativeVirtualKeyCode: virtualKey });
}
async function capture(name, width, height) {
  await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await command('Page.navigate', { url: 'http://127.0.0.1:8765/' });
  await ready();
  const info = await evaluate(`({url:location.href,viewport:[innerWidth,innerHeight],documentWidth:document.documentElement.scrollWidth,documentHeight:document.documentElement.scrollHeight,links:[...document.querySelectorAll('#public-links a')].map(a=>[a.textContent.trim(),a.getAttribute('href')]),tabs:document.querySelector('#course-tabs').children.length,cards:document.querySelector('#course-cards').children.length,status:document.querySelector('#catalog-status').textContent,heroImage:getComputedStyle(document.querySelector('.hero')).backgroundImage,newsletterImage:getComputedStyle(document.querySelector('.newsletter')).backgroundImage})`);
  const screenshot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  await writeFile(new URL(`./${name}.png`, import.meta.url), Buffer.from(screenshot.data, 'base64'));
  return info;
}

try {
  await command('Page.enable');
  await command('Runtime.enable');
  await command('Network.enable');
  const desktop = await capture('desktop', 1440, 900);
  const intermediate = await capture('intermediate', 820, 900);
  const mobile = await capture('mobile', 390, 844);
  await evaluate(`document.querySelector('#newsletter-email').value='test@example.com';document.querySelector('#newsletter-email').focus()`);
  await key('Enter');
  await delay(250);
  await evaluate(`document.querySelector('.newsletter-form button').click()`);
  await delay(250);
  const newsletter = await evaluate(`({url:location.href,email:document.querySelector('#newsletter-email').value,localStorageLength:localStorage.length,sessionStorageLength:sessionStorage.length})`);
  if (newsletter.url !== 'http://127.0.0.1:8765/' || requests.some(url => url.includes('test%40example.com'))) throw new Error('Newsletter submitted email');
  await evaluate(`document.querySelector('.menu-toggle').focus()`);
  await key('Enter');
  const menuOpen = await evaluate(`({expanded:document.querySelector('.menu-toggle').getAttribute('aria-expanded'),hidden:document.querySelector('#public-links').hidden,active:document.activeElement.className})`);
  const menuShot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile(new URL('./mobile-menu.png', import.meta.url), Buffer.from(menuShot.data, 'base64'));
  await key('Tab');
  const firstChoice = await evaluate(`({text:document.activeElement.textContent.trim(),href:document.activeElement.getAttribute('href')})`);
  await key('Tab');
  const secondChoice = await evaluate(`({text:document.activeElement.textContent.trim(),href:document.activeElement.getAttribute('href')})`);
  const result = { browser: 'Microsoft Edge headless CDP', route: 'http://127.0.0.1:8765/', desktop, intermediate, mobile, newsletter, requestsWithEmail: requests.filter(url => url.includes('test%40example.com')), menuOpen, firstChoice, secondChoice };
  await writeFile(new URL('./observations.json', import.meta.url), JSON.stringify(result, null, 2));
  process.stdout.write(JSON.stringify(result, null, 2));
} finally {
  ws.close();
  edge.kill();
}
