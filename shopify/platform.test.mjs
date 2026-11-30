import test from 'node:test';
import assert from 'node:assert/strict';
import * as platform from './platform.mjs';
test('pricing link accepts only Shopify shop and valid handle', () => {
  assert.equal(platform.pricingUrl('demo.myshopify.com','labely'), 'https://admin.shopify.com/store/demo/charges/labely/pricing_plans');
  assert.throws(() => platform.pricingUrl('evil.com','labely'));
  assert.throws(() => platform.pricingUrl('demo.myshopify.com','../other'));
});
test('authenticated tenant is isolated', async () => {
  const authenticate = {admin: async () => ({session:{shop:'demo.myshopify.com'},admin:{}})};
  assert.equal((await platform.requireShop(authenticate,{})).session.shop,'demo.myshopify.com');
  await assert.rejects(platform.requireShop(authenticate,{},'other.myshopify.com'));
});
test('Polygnot handles JSON, JS and erasable TypeScript', () => {
  assert.equal(platform.polyglotSource('json','{"x":1}'),'export default {"x":1};\n');
  assert.match(platform.polyglotSource('ts','export const n: number = 2;'),/export const n\s*= 2/);
  assert.throws(() => platform.polyglotSource('python','print(1)'));
});
test('Forge view rejects unsupported nodes and keeps text as data', () => {
  assert.deepEqual(platform.forgeView({title:'<script>',text:'Hello'}),{title:'<script>',text:'Hello'});
  assert.throws(() => platform.forgeView({title:42,text:'Hello'}));
});
