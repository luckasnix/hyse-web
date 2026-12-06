# Hyse

Hyse Comics is an experimental comic reader. Its source, tests, and Cloudflare Worker configuration live in [`apps/comics`](apps/comics). The app runs in the local Workers runtime while its first deployment is pending. The [Comics workflow](.github/workflows/comics.yml) validates changes.

## 🛠️ Hyse Comics stack

![Hyse Comics logo featuring a green illustrated emblem beside the wordmark.](apps/comics/public/logo.svg "Hyse Comics logo")

- [TypeScript](https://www.typescriptlang.org) keeps the application typed and maintainable.
- [Vite](https://vite.dev) and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) power development and production builds for [Cloudflare Workers](https://developers.cloudflare.com/workers/).
- [TanStack Start](https://tanstack.com/start) provides the full-stack application framework, including routing and data loading.
- [React](https://react.dev) provides the user interface.
- [Material UI](https://mui.com/material-ui), [Embla Carousel](https://www.embla-carousel.com), and [Tabler Icons](https://tabler.io/icons) provide the application's components and icons.
- [Vitest](https://vitest.dev) provides the test runner, using [Browser Mode](https://vitest.dev/guide/browser) with [Playwright](https://playwright.dev) for component and user-interaction tests in Chromium.

## 🚀 Getting started

Follow the steps below to set up and run the project in your local environment.

Before you begin, make sure [Node.js](https://nodejs.org/en/download) and [pnpm](https://pnpm.io/installation) are installed at the versions specified in [`.nvmrc`](./.nvmrc) and the `packageManager` field of [`package.json`](./package.json), respectively.

Use the `pn` shorthand for pnpm commands in scripts and documentation.

1. Clone the repository:

    Open your terminal and run the following command:

    ```bash
    git clone https://github.com/luckasnix/hyse-comics-web.git
    ```

2. Navigate to the project directory:

    ```bash
    cd hyse-comics-web
    ```

3. Install dependencies:

    ```bash
    pn install --frozen-lockfile
    ```

4. Run the development server in the local Workers runtime:

    ```bash
    pn dev:comics
    ```

5. Open in your browser:

    Open [http://localhost:3001](http://localhost:3001) in your browser to view the result.

From the repository root, `pn dev` (or `pn dev:all`) starts every app in parallel. Inside `apps/comics`, `pn dev` starts Comics directly.

## Workspace commands

From the repository root, `pn build`, `pn type:check`, `pn test`, and `pn test:coverage` run the corresponding script in each workspace package that defines it. `pn check-ci` checks formatting, lint, and import order across the workspace. Use `pn -C apps/comics` followed by an app command to work on Comics from the root, or run the command directly inside `apps/comics`.

## 🧪 Testing

Tests use Vitest with Browser Mode and Playwright for browser-dependent behavior in Chromium. Browser-independent tests run directly in Node.js.

After installing the project dependencies, install Chromium once:

```bash
pn -C apps/comics exec playwright install chromium
```

Run the test suite once:

```bash
pn -C apps/comics test
```

Start Vitest in watch mode while developing:

```bash
pn -C apps/comics test:watch
```

Generate the coverage report:

```bash
pn -C apps/comics test:coverage
```

## 📦 Production preview

Build the Worker and its static assets:

```bash
pn -C apps/comics build
```

Preview the production build in the local Workers runtime:

```bash
pn -C apps/comics preview
```

For setup and publishing, see the [workspace deployment guide](docs/deployment.md). The [Comics deployment guide](apps/comics/docs/deployment.md) covers the Worker configuration, custom domains, and release checks.

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](./LICENSE.md).
