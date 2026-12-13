import test from 'node:test';
import assert from 'node:assert/strict';
import { parseSermon, validateSermon } from '../src/lib/parse.js';
import { exportModel, toText } from '../src/lib/export.js';

const wrap = (body) => `---\nseries: S\ntitle: T\ndate: 2026-12-13\n---\n**T**\n*John 3:16*\n\n# 1. A point with a __blank__.\n\n${body}\n`;
const lines = (body) => parseSermon(wrap(body)).sections[0].items.filter((i) => i.type === 'line');
const shape = (body) => lines(body).map((l) => [l.depth, l.raw]);

test('"-- " at the start of a line is a nested line', () => {
  assert.deepEqual(shape('- Top line.\n-- Nested under it.\n- Back to the top.'), [
    [0, 'Top line.'],
    [1, 'Nested under it.'],
    [0, 'Back to the top.']
  ]);
});

test('"--" only counts at the very start of a line', () => {
  assert.deepEqual(shape('- Wait -- what?\n- Ends with a dash --\nA plain line -- with dashes.'), [
    [0, 'Wait -- what?'],
    [0, 'Ends with a dash --'],
    [0, 'A plain line -- with dashes.']
  ]);
});

test('it needs a space after the dashes, and more dashes are not a nest', () => {
  assert.deepEqual(shape('--no space here\n--- three dashes and words\n---- four and words'), [
    [0, '--no space here'],
    [0, '--- three dashes and words'],
    [0, '---- four and words']
  ]);
});

test('dividers still divide, and a lone "--" is ignored', () => {
  assert.deepEqual(shape('- a\n---\n--\n----\n- b'), [[0, 'a'], [0, 'b']]);
});

test('indentation is still ignored, so an indented "--" still nests', () => {
  assert.deepEqual(shape('- Top\n     -- Indented marker\n\t-- Tab-indented marker'), [
    [0, 'Top'],
    [1, 'Indented marker'],
    [1, 'Tab-indented marker']
  ]);
});

test('a nested line keeps blanks, bold, links, and a trailing reference', () => {
  const doc = parseSermon(wrap('- Top.\n-- Sub with a __second__ blank and **bold** and [a link](https://example.com/x). (Romans 1:32)'));
  const sub = doc.sections[0].items[1];
  assert.equal(sub.depth, 1);
  assert.equal(sub.cite, 'Romans 1:32');
  assert.deepEqual(doc.blanks.map((b) => b.ans), ['blank', 'second']);
  assert.ok(sub.tokens.some((t) => t.type === 'em' && t.text === 'bold'));
  assert.ok(sub.tokens.some((t) => t.type === 'link'));
  assert.deepEqual(validateSermon(doc).errors, []);
});

test('a nested line with no line above it is still a nested line', () => {
  assert.deepEqual(shape('-- First thing in the point.'), [[1, 'First thing in the point.']]);
});

test('a bullet, a star, and a bare line are all level 0', () => {
  assert.deepEqual(shape('- dash\n* star\nbare'), [[0, 'dash'], [0, 'star'], [0, 'bare']]);
});

test('export indents a nested line one step under its parent', () => {
  const doc = parseSermon(wrap('- Top __word__.\n-- Sub line. (Romans 1:32)'));
  const text = toText(exportModel(doc, { status: {}, notes: {} }));
  assert.match(text, /\n {3}• Top ______\.\n {6}– Sub line\. \(Romans 1:32\)\n/);
});
