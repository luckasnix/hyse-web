# Hyse UI

Hyse UI is the workspace library for shared React components and hooks. Hyse web apps import it locally as `@hyse/ui-web`. Its first export, `helloWorld()`, lets you verify the workspace link.

## 🚀 Getting started

Follow the [workspace setup instructions](../../README.md#-getting-started) to install dependencies and build the library. [Hyse Comics](../../apps/comics/README.md) already declares `"@hyse/ui-web": "workspace:*"` in its dependencies. To link another workspace app, add the same dependency to its `package.json` and run `pn install` from the repository root.

## 🧩 Usage

```ts
import { helloWorld } from "@hyse/ui-web";

helloWorld(); // "Hello World!"
```

To try the import from Comics, run this command from the repository root.

```bash
pn -C apps/comics exec node --input-type=module -e "import { helloWorld } from '@hyse/ui-web'; console.log(helloWorld())"
```

## 🛠️ Development

The public API lives in `src/index.ts`. When adding a component or hook, export it and its public types from that entry point. React is a peer dependency supplied by the consuming app.

From the repository root, `pn dev:comics` starts the Comics dev server and watches the library for changes. To work on the library by itself, use the following commands.

| Command | Purpose |
| --- | --- |
| `pn --filter @hyse/ui-web run dev` | Rebuild the library as its source changes. |
| `pn --filter @hyse/ui-web run build` | Generate the ESM entry point and TypeScript declarations in `packages/ui/dist/`. |
| `pn --filter @hyse/ui-web run type:check` | Check the package's TypeScript source and build configuration. |

The `prepare` script runs the initial build during workspace installation. The generated `dist/` directory is ignored by Git.

## 📄 License

Licensed under the [PolyForm Shield License 1.0.0](LICENSE.md).
