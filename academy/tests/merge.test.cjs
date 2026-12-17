// Self-check for merge(): extract and run it against sample states.
const fs = require('fs'); const src = fs.readFileSync(require("path").join(__dirname, "../site/app.js"), 'utf8');
const body = src.slice(src.indexOf('function merge(o)'), src.indexOf('async function initSync'));
const assert = require('assert');
const run = (P, o) => { const f = new Function('P', body + '; const c = merge(o); return [P, c];'.replace('merge(o)', 'merge(arguments[1])')); return f(P, o); };
let [P, c] = run({ done: { a: 1 }, quiz: { 'gl/1B': { best: 5, total: 8 } }, wrong: { x: 1 }, at: 10 }, { done: { b: 2 }, quiz: { 'gl/1B': { best: 7, total: 8 } }, wrong: { y: 1 }, at: 20 });
assert.deepStrictEqual(Object.keys(P.done).sort(), ['a', 'b']); assert.strictEqual(P.quiz['gl/1B'].best, 7); assert.deepStrictEqual(P.wrong, { y: 1 }); assert.ok(c);
[P, c] = run({ done: { a: 1 }, quiz: {}, wrong: { x: 1 }, at: 30 }, { done: {}, quiz: {}, wrong: { y: 1 }, at: 20 });
assert.deepStrictEqual(P.wrong, { x: 1 }); assert.ok(!c);
[P, c] = run({ done: {}, quiz: {}, wrong: {}, at: 0 }, null); assert.ok(!c);
console.log('merge self-check passed');
