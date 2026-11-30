# Vedoy Shopify Bridge — tutorial (experimental)

## 1. Requirements
Install Rust/Cargo, Node.js 22.12+ (or the Shopify template's higher minimum), Git and Shopify CLI. Create a development store at https://dev.shopify.com/dashboard.

## 2. Clone the bridge and create a Shopify app
```bash
git clone -b feat/shopify-bridge https://github.com/leandervedoy/VedoyScript-.git vedoyscript
npm install -g @shopify/cli@latest
shopify app init
```
Select the React Router template and your development organization. The official template is the Forge compatibility host, not a native Forge runtime. Assume sibling directories vedoyscript and my-app below.

## 3. Attach VedoyScript
```bash
cd my-app
node ../vedoyscript/shopify/vedoy.mjs attach
```
Edit vedoy/logic.vdy:
```text
Function LabelText():
    Return "New".
```
Build:
```bash
node ../vedoyscript/shopify/vedoy.mjs build
```
The bridge exports the compiler's JavaScript functions in app/generated/vedoy.mjs and produces a TypeScript declaration. Import LabelText from that module in an official template route and validate its unknown return type before using it. The current compiler only handles basic no-argument functions; source must be trusted. This ES module adapter is an initial interoperability target, not the full Polygnot implementation.

## 4. Develop and test
```bash
node ../vedoyscript/shopify/vedoy.mjs dev
node ../vedoyscript/shopify/vedoy.mjs test
node ../vedoyscript/shopify/vedoy.mjs validate
```
Use separate terminal sessions. Rebuild after editing .vdy files. Test actual installation, authenticated API calls, tenant isolation, uninstall and webhook handling on the dev store. Generate theme extensions with the official Shopify CLI. Keep OAuth/session verification, webhook HMAC checks and minimal scopes in Shopify's maintained libraries; do not replace them with experimental cryptography.

## 5. Release
Host the backend separately with persistent session storage, configure HTTPS URLs and environment secrets, add billing plans and mandatory privacy webhooks where applicable, then run:
```bash
node ../vedoyscript/shopify/vedoy.mjs deploy
```
The bridge requests a Shopify app version without release. Review and release it explicitly in Shopify, and submit a public app for review. This is not backend hosting or App Store approval.

## Platform adapters
Optional trusted source files in the app's vedoy directory: interop.js, interop.ts (erasable TypeScript only), and interop.json. Running build generates matching modules in app/generated. Node 22.16 or newer is required for the experimental TypeScript stripping API. The generated platform.server.mjs exposes requireShop(authenticate, request, expectedShop), forgeView(view), and pricingUrl(shop, handle). Use the official Shopify authentication library; take the shop identity from its verified session, never from user input. The Forge adapter validates text data only; render with safe framework text bindings. The pricing link does not verify paid entitlements or create plans. Configure Shopify App Pricing in the Partner Dashboard and implement verified entitlement checks before gating paid features.

Run bridge checks from the VedoyScript repository with cargo test and node --test shopify/*.test.mjs. GitHub Actions also runs these commands. Do not release an untested production app.

## Status and limits
The bridge module has two locally passing unit tests using sample compiler output. Cargo and Shopify CLI were unavailable in the authoring environment; real compiler execution, CLI flags, full application build, store installation, billing, privacy compliance, Shield integration, native Forge runtime and Polygnot multi-language compilation are not verified or implemented by this bridge. No live deployment. The existing Vedoy-Labely repository lacks the standard app configuration on its main branch; migrate it deliberately rather than overwriting it.

Official docs: https://shopify.dev/docs/apps/build and https://shopify.dev/docs/api/shopify-cli
