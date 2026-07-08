# Danger TypeScript 7 Action Repro

This repo reproduces `danger/danger-js@13.0.10` failing when its Dockerfile
installs unpinned `typescript@latest`.

The Action build installs `typescript@7.0.2`:

```text
RUN yarn remove 'typescript' --dev && yarn add 'typescript'
...
Direct dependencies
└─ typescript@7.0.2
```

Then the TypeScript Dangerfile fails before it can run:

```text
TypeError: ts.getDefaultCompilerOptions is not a function
    at typescriptify (/usr/src/danger/dist/runner/runners/utils/transpiler.js:158:30)
```

Evidence:

- PR: https://github.com/clates/danger-ts-bug/pull/1
- Failed Action run: https://github.com/clates/danger-ts-bug/actions/runs/28969794511
- Failing upstream Dockerfile line: https://github.com/danger/danger-js/blob/13.0.10/Dockerfile#L16

Local repro:

```sh
npm install
npm run repro:danger
```

Likely hotfix:

```dockerfile
RUN yarn remove 'typescript' --dev && yarn add 'typescript@6.0.3'
```
