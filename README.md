# Hyse Web

This monorepo contains Hyse's web applications. Each app lives under [`apps/`](apps/) and has its own README, deployment configuration, and software license. A pnpm workspace manages dependencies and shared development tools.

## Applications

| Application                          | Description                |
| ------------------------------------ | -------------------------- |
| [Hyse Comics](apps/comics/README.md) | Experimental comic reader. |

## Getting started

Install the Node.js version in [`.nvmrc`](.nvmrc) and the pnpm version specified by `packageManager` in [`package.json`](package.json). The workspace uses `pn` as shorthand for pnpm.

```bash
git clone https://github.com/luckasnix/hyse-web.git
cd hyse-web
pn install --frozen-lockfile
```

## Workspace commands

Run these commands from the repository root. Build, type-check, and test commands run in each workspace package that defines the corresponding script. To run a single app, follow its README.

| Command | Purpose |
| --- | --- |
| `pn dev` or `pn dev:all` | Start all app development servers in parallel. |
| `pn build` | Build the workspace packages. |
| `pn type:check` | Check TypeScript types. |
| `pn test` | Run the test suites. |
| `pn test:coverage` | Run the tests with coverage. |
| `pn check-ci` | Check formatting, lint, and import order across the workspace. |

For deployment instructions, see the [workspace deployment guide](docs/deployment.md).

## Licenses

Each application has a `LICENSE.md` in its own directory. The [root license](LICENSE.md) covers shared workspace files.
