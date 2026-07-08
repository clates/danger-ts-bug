const { spawnSync } = require("node:child_process");

function run(args) {
  return spawnSync(process.execPath, args, {
    cwd: process.cwd(),
    encoding: "utf8",
  });
}

const danger = run(["scripts/run-danger-repro.js"]);
const dangerOutput = `${danger.stdout}\n${danger.stderr}`;
if (danger.status === 0) {
  console.error("Expected Danger runner to fail, but it passed.");
  console.error(danger.stdout);
  process.exit(1);
}

if (!dangerOutput.includes("ts.getDefaultCompilerOptions is not a function")) {
  console.error("Danger failed, but not with the expected TypeScript API error.");
  console.error(danger.stdout);
  console.error(danger.stderr);
  process.exit(1);
}

if (!dangerOutput.includes("danger/distribution/runner/runners/utils/transpiler")) {
  console.error("Danger failed, but not through the expected transpiler path.");
  console.error(danger.stdout);
  console.error(danger.stderr);
  process.exit(1);
}

const ts7 = run(["scripts/check-typescript-api.js", "typescript"]);
if (ts7.status === 0) {
  console.error("Expected TypeScript 7 check to fail, but it passed.");
  console.error(ts7.stdout);
  process.exit(1);
}

if (!ts7.stderr.includes("ts.getDefaultCompilerOptions is not a function")) {
  console.error("TypeScript 7 failed, but not with the expected API error.");
  console.error(ts7.stdout);
  console.error(ts7.stderr);
  process.exit(1);
}

const ts6 = run(["scripts/check-typescript-api.js", "typescript6"]);
if (ts6.status !== 0) {
  console.error("Expected TypeScript 6 control check to pass, but it failed.");
  console.error(ts6.stdout);
  console.error(ts6.stderr);
  process.exit(1);
}

console.log("Reproduction confirmed:");
console.log("- danger@13.0.5 fails while transpiling dangerfile.ts");
console.log("- typescript@7.0.2 does not expose getDefaultCompilerOptions");
console.log("- typescript@6.0.3 exposes getDefaultCompilerOptions");
