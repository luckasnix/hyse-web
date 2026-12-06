# Hyse Comics deployment

Hyse Comics builds as the `hyse-comics-web` Cloudflare Worker. It serves the rendered pages, `/api` routes, and static assets. Follow the [workspace deployment guide](../../../docs/deployment.md) for installation and publishing. Run app commands from `apps/comics`.

## Worker configuration

The [Wrangler configuration](../wrangler.jsonc) sets the Worker name and the `global_fetch_strictly_public` flag. SSR loaders use the public origin to call the Worker's own API. If you have several Cloudflare accounts, set `account_id` to the intended account before deploying.

Vite generates `dist/server`, `dist/client`, and `.wrangler/deploy/config.json` inside `apps/comics`. Wrangler uses that configuration to package the server and assets together.

## Release checks

The [Comics workflow](../../../.github/workflows/comics.yml) reports the `Standard` check on pull requests. It validates types, formatting, lint, tests, and the build when Comics or shared tooling changes.

Run these checks in the production preview and again at the published URL.

- Open the homepage and confirm the recommendations load.
- Open a comic, a chapter, and a user profile directly by URL to check server-side rendering.
- Visit `/api/comics` and confirm it returns the catalog. Check that covers and chapter images load from their external URLs.

After the first deployment, the Worker can use a [Cloudflare Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) such as `comics.hyse.app` if the account manages the `hyse.app` zone.

## Data, bindings, and secrets

The prototype serves mock data and requires no D1, KV, R2, or production secrets. Sign-in and sign-up are UI placeholders.

When adding a backend, declare its bindings in [`wrangler.jsonc`](../wrangler.jsonc) and run `pn cf-typegen` to generate their TypeScript definitions before checking types.

Use `apps/comics/.dev.vars` for local secrets. For production secrets, use `pn exec wrangler secret put SECRET_NAME` or the Cloudflare dashboard. Variables prefixed with `VITE_` are exposed to the browser. See [Cloudflare secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
