import { stripTypeScriptTypes } from 'node:module';
const shopPattern = /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/;
const handlePattern = /^[a-z0-9][a-z0-9-]*$/;
export function pricingUrl(shop, handle) {
  if (typeof shop !== 'string' || !shopPattern.test(shop) || typeof handle !== 'string' || !handlePattern.test(handle)) throw new Error('Invalid shop or app handle');
  return 'https://admin.shopify.com/store/' + shop.split('.')[0] + '/charges/' + handle + '/pricing_plans';
}
export async function requireShop(authenticate, request, expectedShop) {
  const context = await authenticate.admin(request);
  const shop = context?.session?.shop;
  if (typeof shop !== 'string' || !shopPattern.test(shop) || !context.admin || (expectedShop !== undefined && expectedShop !== shop)) throw new Response('Forbidden', {status:403});
  return context;
}
export function polyglotSource(language, source) {
  if (typeof source !== 'string') throw new Error('Expected source string');
  if (language === 'js') return source;
  if (language === 'ts') return stripTypeScriptTypes(source, {mode:'strip'});
  if (language === 'json') {
    JSON.parse(source);
    return 'export default JSON.parse(' + JSON.stringify(source) + ');\n';
  }
  throw new Error('Unsupported Polygnot target: ' + language);
}
export function forgeView(view) {
  if (!view || typeof view.title !== 'string' || typeof view.text !== 'string') throw new Error('Invalid Forge view');
  return {title:view.title,text:view.text};
}
