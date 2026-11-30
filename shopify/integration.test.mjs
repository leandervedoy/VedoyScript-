import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
test('attach compiles actual VedoyScript and interoperable JSON', async () => {
  const root = mkdtempSync(join(tmpdir(),'vedoy-shopify-'));
  try {
    mkdirSync(join(root,'app')); mkdirSync(join(root,'vedoy'));
    writeFileSync(join(root,'shopify.app.toml'),'');
    writeFileSync(join(root,'package.json'),'{}');
    writeFileSync(join(root,'vedoy/interop.json'),'{"enabled":true}');
    const result = spawnSync(process.execPath,[fileURLToPath(new URL('./vedoy.mjs',import.meta.url)),'attach',root],{encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
    assert.equal((await import(pathToFileURL(join(root,'app/generated/vedoy.mjs')).href)).LabelText(),'New');
    assert.deepEqual((await import(pathToFileURL(join(root,'app/generated/interop-json.mjs')).href)).default,{enabled:true});
    assert.match(readFileSync(join(root,'app/generated/vedoy.d.mts'),'utf8'),/LabelText/);
  } finally { rmSync(root,{recursive:true,force:true}); }
});
