import test from 'node:test';
import assert from 'node:assert/strict';
import { saveReturn, loadReturn, clearReturn, scrollTarget } from '../src/lib/return.js';

function fakeStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

test('a saved spot comes back, then can be cleared', () => {
  globalThis.localStorage = fakeStorage();
  globalThis.sessionStorage = fakeStorage();
  const t = 1_000_000;
  assert.equal(saveReturn('s1', { index: 2, top: 120, y: 900 }, t), true);
  const v = loadReturn('s1', t + 5000);
  assert.equal(v.index, 2);
  assert.equal(v.top, 120);
  clearReturn('s1');
  assert.equal(loadReturn('s1', t + 5000), null);
});

test('a spot older than 30 minutes is ignored', () => {
  globalThis.localStorage = fakeStorage();
  globalThis.sessionStorage = fakeStorage();
  saveReturn('s1', { index: 0, top: 10, y: 50 }, 0);
  assert.equal(loadReturn('s1', 31 * 60 * 1000), null);
});

test('spots are kept per sermon', () => {
  globalThis.localStorage = fakeStorage();
  globalThis.sessionStorage = fakeStorage();
  saveReturn('a', { index: 1, top: 1, y: 1 }, 0);
  assert.equal(loadReturn('b', 1), null);
});

test('works when storage throws', () => {
  const broken = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); }, removeItem() { throw new Error('no'); } };
  globalThis.localStorage = broken;
  globalThis.sessionStorage = broken;
  assert.equal(saveReturn('s', { index: 0, top: 0, y: 0 }), false);
  assert.equal(loadReturn('s'), null);
  clearReturn('s');
});

test('scroll target keeps the tapped link where it was, even if the page height changed', () => {
  // link was 120px from the top of the screen; now it sits 400px down the page with scrollY 0
  assert.equal(scrollTarget({ index: 2, top: 120, y: 900 }, 400, 0), 280);
  assert.equal(scrollTarget({ index: 2, top: 120, y: 900 }, 50, 0), 0);
});

test('scroll target falls back to the saved position when the link is gone', () => {
  assert.equal(scrollTarget({ index: 9, top: 120, y: 900 }, null, 0), 900);
  assert.equal(scrollTarget(null, null, 0), 0);
});
