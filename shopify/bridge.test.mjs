import test from 'node:test';
import assert from 'node:assert/strict';
import { toModule } from './vedoy.mjs';
test('exports declared VedoyScript functions as an ES module', async () => {
  const code = toModule('Function LabelText():\n    Return "New".\n', 'function LabelText() { return "New"; }');
  const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  assert.equal(mod.LabelText(), 'New');
});
test('rejects duplicate names and empty sources', () => {
  assert.throws(() => toModule('Function A():\nFunction A():', ''));
  assert.throws(() => toModule('# empty', ''));
});
