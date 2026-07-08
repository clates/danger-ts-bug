const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");

const fixturePath = join(__dirname, "..", "fixtures", "danger-dsl.json");
const runnerPath = require.resolve(
  "danger/distribution/commands/danger-runner.js",
);

const result = spawnSync(
  process.execPath,
  [runnerPath, "--dangerfile", "dangerfile.ts", "--text-only"],
  {
    cwd: join(__dirname, ".."),
    encoding: "utf8",
    env: {
      ...process.env,
      DANGER_FAKE_CI: "1",
      DANGER_TEST_REPO: "clates/danger-ts-bug",
      DANGER_TEST_PR: "1",
    },
    input: readFileSync(fixturePath, "utf8"),
  },
);

process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
process.exit(result.status ?? 1);
