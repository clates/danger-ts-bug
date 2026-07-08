# DangerJS TypeScript 7 Repro

Minimal reproduction for a DangerJS failure when its Docker action installs
`typescript@latest` and then tries to transpile a TypeScript Dangerfile.

DangerJS 13.0.5 calls `ts.getDefaultCompilerOptions()` while transpiling
`dangerfile.ts`:

- https://github.com/danger/danger-js/blob/13.0.5/source/runner/runners/utils/transpiler.ts#L130-L132

The DangerJS action Dockerfile installs TypeScript without pinning a version:

- https://github.com/danger/danger-js/blob/13.0.5/Dockerfile#L16

TypeScript 7.0.2 no longer exposes the TypeScript 6 programmatic API from
`require("typescript")`, so that call now throws.

## Reproduce

```sh
npm install
npm run repro:danger
```

Expected failure:

```text
TypeError: ts.getDefaultCompilerOptions is not a function
    at typescriptify (.../node_modules/danger/distribution/runner/runners/utils/transpiler.js:158:30)
```

This command runs the real `danger@13.0.5` runner against `dangerfile.ts` with a
minimal fixture DSL. It does not require a GitHub token or a real pull request.

## Underlying TypeScript API Difference

```sh
npm run repro:ts7
```

Expected failure:

```text
typeof getDefaultCompilerOptions: undefined
TypeError: ts.getDefaultCompilerOptions is not a function
```

## Control

```sh
npm run control:ts6
```

Expected result:

```text
typeof getDefaultCompilerOptions: function
default compiler options: { target: 12, jsx: 1 }
```

## Assert Both Cases

```sh
npm test
```

This command passes only when TypeScript 7 fails with the expected missing API
and the real Danger runner fails through its TypeScript transpiler path.

## Docker Fragment

This mirrors the unpinned TypeScript install behavior in the DangerJS action
Dockerfile:

```sh
docker build --no-cache -f Dockerfile.danger-fragment .
```

It is expected to fail once `yarn add typescript` resolves to TypeScript 7.

## TypeScript Context

The TypeScript 7.0 RC notes state that a stable programmatic API is not expected
until at least TypeScript 7.1, and recommend using the TypeScript 6 API for
tooling that still imports TypeScript directly:

- https://devblogs.microsoft.com/typescript/announcing-typescript-7-0-rc/#running-side-by-side-with-typescript-6-0
