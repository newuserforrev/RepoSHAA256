const stageLabels = [
  ["↳", "DEFINED"],
  ["⌘", "AGENT"],
  ["✓", "CHECK"],
  ["◇", "HUMAN"],
];

const examples = {
  feature: [
    ["Pick up the ticket", "Trigger · Story ready for development"],
    ["Build the change", "Developer agent · Repository context"],
    ["Verify with tests", "QA agent · Attach the results"],
    ["Review the pull request", "Approval gate · Named reviewer"],
  ],
  tests: [
    ["Flag an intermittent failure", "Trigger · CI reports a flaky test"],
    ["Find and fix the cause", "Developer agent · Reproduce the failure"],
    ["Repeat the test suite", "QA agent · Verify the fix holds"],
    ["Review the test change", "Approval gate · Test owner"],
  ],
  upgrade: [
    ["Queue the upgrade", "Trigger · Framework update ticket"],
    ["Update the service", "Developer agent · Apply migration steps"],
    ["Compare behavior", "QA agent · Run compatibility checks"],
    ["Review the upgrade", "Approval gate · Service owner"],
  ],
};

export function getWorkflowSteps(id) {
  if (!Object.hasOwn(examples, id)) return null;

  return examples[id].map(([title, detail], index) => {
    const [icon, state] = stageLabels[index];
    return { title, detail, icon, state };
  });
}

export function createWorkflowSelector(initialWorkflow, showWorkflow) {
  let current;

  function select(id) {
    if (id === current) return;
    const steps = getWorkflowSteps(id);
    if (!steps) return;

    current = id;
    showWorkflow(id, steps);
  }

  select(initialWorkflow);
  return select;
}
