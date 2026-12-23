// Service worker self-check: runs site/sw.js with stubbed worker APIs; daily notification pick and click target.
const fs = require('fs'), vm = require('vm');
const L = { start: [2026, 11, 24], items: [['a', 'First'], ['b', 'Second'], ['c', 'Third']] };
const handlers = {}, shown = [], opened = [];
const self = { addEventListener: (t, f) => { handlers[t] = f; }, registration: { scope: 'https://x.test/app/', showNotification: (t, o) => { shown.push([t, o]); return Promise.resolve(); } },
  clients: { matchAll: async () => [], openWindow: async u => { opened.push(u); } }, skipWaiting() {} };
const caches = { open: async () => ({ match: async () => ({ json: async () => L }) }), keys: async () => [] };
const ctx = { self, caches, location: { origin: 'https://x.test' }, URL, Response, Promise, Date, Math, console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(require('path').join(__dirname, '../site/sw.js'), 'utf8'), ctx);
const fire = async (t, e) => { let p; handlers[t](Object.assign({ waitUntil: x => { p = x; } }, e)); await p; };
(async () => {
  for (const [d, want] of [['2026-12-24', 'First'], ['2026-12-26', 'Third'], ['2026-12-27', 'First'], ['2026-12-23', 'Third']]) {
    const RealDate = Date; ctx.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(d + 'T10:00:00'); } };
    shown.length = 0; await fire('periodicsync', { tag: 'ffa-daily' });
    if (!shown[0] || shown[0][1].body !== want) { console.error('sw daily pick wrong for', d); process.exit(1); }
  }
  await fire('notificationclick', { notification: { close() {}, data: '#insight--b' } }); if (opened[0] !== 'https://x.test/app/#insight--b') { console.error('sw click wrong', opened[0]); process.exit(1); } console.log('sw self-check passed');
})();
