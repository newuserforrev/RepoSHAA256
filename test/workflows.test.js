import assert from "node:assert/strict";
import { test } from "node:test";
import { createWorkflowSelector, getWorkflowSteps } from "../src/workflows.js";

test("selecting a different example replaces the displayed workflow", () => {
  const rendered = [];
  const select = createWorkflowSelector("feature", (id, steps) =>
    rendered.push([id, steps[0].title]),
  );
  select("tests");
  select("upgrade");
  select("upgrade");
  select("unknown");
  select("feature");

  assert.deepEqual(rendered, [
    ["feature", "Pick up the ticket"],
    ["tests", "Flag an intermittent failure"],
    ["upgrade", "Queue the upgrade"],
    ["feature", "Pick up the ticket"],
  ]);
});

test("every example ends with a named human approval role", () => {
  for (const id of ["feature", "tests", "upgrade"]) {
    const steps = getWorkflowSteps(id);
    assert.deepEqual(
      steps.map(({ state }) => state),
      ["DEFINED", "AGENT", "CHECK", "HUMAN"],
    );
    assert.match(steps.at(-1).detail, /^Approval gate · .+/);
  }
});
