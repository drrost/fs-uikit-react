## Requirements: Private React TypeScript Component Library distributed via GitHub (npm git dependency)

### 1. Purpose and scope

**REQ-SCOPE-01** The system shall provide a reusable UI component library implemented in **React** and **TypeScript**, hosted in a **private GitHub repository**, and consumable in other projects via **npm** using a **git URL** dependency.

**REQ-SCOPE-02** The system shall support consumption without publishing to a public registry (npmjs.org).

### 2. Definitions

**REQ-DEF-01** “Consumer project” = an application/repository that installs the library as an npm dependency.
**REQ-DEF-02** “Distribution artifact” = compiled JavaScript output + TypeScript declaration files (+ required static assets) produced from the source.

### 3. Assumptions and constraints

**CONSTR-01** The library shall be installable from a private GitHub repository using a git reference (tag or commit hash) supported by npm.

**CONSTR-02** The consumer project shall not be required to compile the library’s TypeScript from `node_modules` to use it (i.e., the repository reference must contain ready-to-use distribution artifacts).

**CONSTR-03** React and ReactDOM shall not be bundled as runtime dependencies of the library; they shall be treated as external peer dependencies.

### 4. Functional requirements

#### Repository and structure

**FR-REPO-01** The repository shall contain separate directories for:

* `src/` (TypeScript/TSX source)
* `dist/` (distribution artifacts)

**FR-REPO-02** The library shall expose a single public entry point (barrel export) for consumer imports (e.g., `src/index.ts` compiled to `dist/index.js` and `dist/index.d.ts`).

#### Build and outputs

**FR-BUILD-01** The build process shall generate:

* JavaScript modules for runtime consumption
* TypeScript declaration files (`.d.ts`) for type checking and IDE support

**FR-BUILD-02** All runtime-required static assets (e.g., CSS files, CSS modules outputs if applicable) shall be included and referenced in the distribution artifact set.

**FR-BUILD-03** The `dist/` artifacts corresponding to a release reference (tag/commit) shall be committed to the repository such that installation from that reference works without executing a build step in the consumer environment.

#### Packaging metadata

**FR-PKG-01** `package.json` shall define:

* entry points pointing to `dist/` (via `exports` and `types`)
* `peerDependencies` for `react` and `react-dom`
* a `files` allowlist that includes `dist/` and required documentation files

**FR-PKG-02** The package shall be importable by consumers using the package name only (e.g., `import { ButtonV2 } from "@scope/ui-kit";`) without deep-importing internal source paths.

#### Versioning and installability

**FR-VERS-01** The library shall support immutable dependency references by allowing consumers to pin to a **git tag** or **commit hash**.

**FR-VERS-02** Each release tag shall correspond to a repository state where `dist/` matches `src/` for that tag.

#### Documentation

**FR-DOC-01** The repository shall contain documentation describing:

* installation via npm git URL (SSH preferred for private repos)
* supported React version range (peer dependency policy)
* import usage and any required style/asset imports

#### Developer experience

**FR-DEV-01** The repository shall support local component development using Storybook (React + TypeScript).

* A Storybook configuration shall exist in the repository enabling developers to run an isolated component playground locally.
* Story files shall be colocated with components under `src/` (e.g., `*.stories.tsx`).
* Storybook and story files shall not be included in the distributed artifacts; `dist/` and package exports shall exclude Storybook-specific code and configs.
* Scripts to start and build Storybook shall be available (e.g., `npm run storybook`, `npm run build:storybook`).

### 5. Non-functional requirements

#### Compatibility

**NFR-COMP-01** The distributed output shall be compatible with common modern bundlers used in consumer projects (e.g., Vite/Webpack/Rollup) without requiring custom compilation of the library source.

**NFR-COMP-02** Type declarations shall be accurate and complete for all exported APIs.

#### Reproducibility

**NFR-REPRO-01** Installing the library from a pinned git tag/commit shall yield deterministic runtime behavior (no dependence on post-install build scripts in the consumer environment).

#### Performance (consumer-side)

**NFR-PERF-01** The package shall be tree-shakeable where feasible (no unnecessary side effects; exports structured to allow dead-code elimination).

#### Security and access control

**NFR-SEC-01** Repository access shall be controlled via GitHub permissions; installation shall not require embedding credentials in source code or package metadata.

### 6. Acceptance criteria

**AC-01** A consumer project can install the library via npm using a git+ssh URL pinned to a tag/commit, and successfully build/run without compiling the library TypeScript from `node_modules`.
**AC-02** Consumer TypeScript tooling resolves all exported types from the installed dependency with no manual path mapping.
**AC-03** The installed package does not include its own React runtime copy (React/ReactDOM are resolved from the consumer).
**AC-04** All required runtime assets referenced by components are present after installation and work at runtime.
