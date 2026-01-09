# FS UI Kit (React + TypeScript)

Private React component library distributed directly from a private GitHub repo as an npm git dependency. No publish to npmjs is required. This repo includes prebuilt `dist/` artifacts so consumer projects do not compile TypeScript from `node_modules`.

## Install (git+ssh)

Prerequisites:
- Access to the private GitHub repository via SSH
- React and ReactDOM installed in the consumer project

Example installation using a git tag:

```bash
npm install git+ssh://git@github.com/your-org/fs-uikit-react.git#v0.1.0
# or pin a commit
# npm install git+ssh://git@github.com/your-org/fs-uikit-react.git#<commit-sha>
```

Peer dependencies expected in the consumer:
```json
{
  "peerDependencies": {
    "react": ">=19.2.3",
    "react-dom": ">=19.2.3"
  }
}
```
Ensure your app uses a compatible React version.

## Usage

Import from the package name (no deep imports needed):

```tsx
import { ButtonV2 } from "@fs/ui-kit-react";

export function App() {
  return (
    <div>
      <ButtonV2 variant="primary">Click me</ButtonV2>
    </div>
  );
}
```

The library includes any required runtime assets in `dist/`. The `ButtonV2` component uses a CSS file that is bundled with the package and will be resolved by your bundler (Vite/Webpack/Rollup). Tree-shaking is enabled (no unnecessary side effects; only CSS files are marked as side effects).

## Developer experience (Storybook)

This repository includes a local Storybook setup for isolated component development.

- Stories are colocated with components under `src/` as `*.stories.tsx`.
- Storybook config lives in `.storybook/` and is not included in the distributed package.
- Story files are excluded from TypeScript build outputs and do not appear in `dist/`.

Commands:

```bash
# start Storybook on http://localhost:6006
npm run storybook

# build static Storybook to storybook-static/
npm run build:storybook
```

## Repository layout

- `src/` – TypeScript/TSX source
- `dist/` – distribution artifacts (compiled JS, `.d.ts`, and assets)
- `src/index.ts` – public barrel, compiled to `dist/index.js` and `dist/index.d.ts`

## Release and versioning

- Each release is a git tag (e.g., `v0.1.0`).
- For every release/tag, ensure `dist/` is regenerated from `src/` and committed so consumers can install directly without building.
- Consumers can pin to a tag or commit hash for immutable installs.

## Notes for maintainers

- React and ReactDOM are peer dependencies and are not bundled with the library.
- Keep type declarations accurate for all exported APIs; `dist/` must include `.d.ts` files for the public surface.
- Avoid adding side effects to modules, to maintain tree-shakeability.
