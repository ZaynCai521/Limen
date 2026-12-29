import assert from "node:assert/strict";
import test from "node:test";
import { resolveCodexHome, resolveLimenPolicyPath } from "../../../src/policy/paths.js";

test("uses the default current-user Codex home and Limen policy path", () => {
  assert.equal(resolveCodexHome({}, "/home/test-user"), "/home/test-user/.codex");
  assert.equal(
    resolveLimenPolicyPath("/home/test-user"),
    "/home/test-user/.limen/policy.yaml",
  );
});

test("uses the configured Codex profile when CODEX_HOME is set", () => {
  const environment = { CODEX_HOME: "/tmp/codex-profile" };
  assert.equal(resolveCodexHome(environment), "/tmp/codex-profile");
});

test("falls back to the default Codex home when CODEX_HOME is blank", () => {
  assert.equal(resolveCodexHome({ CODEX_HOME: "  " }, "/home/test-user"), "/home/test-user/.codex");
});
