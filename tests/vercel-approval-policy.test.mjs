import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("non-Production execution is delegated and Production release remains explicitly gated", async () => {
  const agents = await read("../AGENTS.md");
  const rules = await read("../PROJECT_RULES.md");
  const release = await read("../.agents/skills/release-management/SKILL.md");
  const policy = await read("../docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md");

  assert.match(agents, /Preview and Staging are not Production/);
  assert.match(rules, /Explicit owner approval is reserved for the Production release gate/);
  assert.match(release, /explicit owner approval for the exact SHA/);
  assert.match(policy, /Preview builds/);
  assert.match(policy, /Staging/);
  assert.match(policy, /Production branch must remain frozen/);
  assert.match(policy, /explicit owner approval after all prior gates pass/);
  assert.match(policy, /2026-12-26 rule required exact owner approval/);
});
