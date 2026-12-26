import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vercel Preview and Production deployments require exact owner approval", async () => {
  const agents = await read("../AGENTS.md");
  const rules = await read("../PROJECT_RULES.md");
  const release = await read("../.agents/skills/release-management/SKILL.md");
  const policy = await read("../docs/engineering/VERCEL-DEPLOYMENT-APPROVAL-POLICY.md");

  for (const document of [agents, rules, release, policy]) {
    assert.match(document, /Preview/);
    assert.match(document, /Production/);
    assert.match(document, /explicit owner approval/);
    assert.match(document, /Read-only|read-only/);
  }
  assert.match(policy, /Git pushes or pull-request updates/);
  assert.match(policy, /stop and obtain explicit approval/);
  assert.match(policy, /No deployment was initiated/);
});
