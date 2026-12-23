import { createWorkflowSelector } from "./workflows.js";

const options = document.querySelector(".workflow-options");
const buttons = [...options.querySelectorAll("button[data-workflow]")];
const list = document.getElementById("workflow-model");
const status = document.getElementById("workflow-status");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderStep({ title, detail, icon, state }) {
  const row = element("li");
  const symbol = element("span", icon, "step-icon");
  symbol.setAttribute("aria-hidden", "true");
  const copy = element("div");
  copy.append(element("strong", title), element("small", detail));
  row.append(
    symbol,
    copy,
    element(
      "span",
      state,
      state === "HUMAN" ? "step-state gate" : "step-state",
    ),
  );
  return row;
}

const select = createWorkflowSelector(
  buttons[0].dataset.workflow,
  (id, steps) => {
    const active = buttons.find((button) => button.dataset.workflow === id);
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button === active));
    list.replaceChildren(...steps.map(renderStep));
    if (!options.hidden)
      status.textContent = `Showing example: ${active.textContent}.`;
  },
);

for (const button of buttons)
  button.addEventListener("click", () => select(button.dataset.workflow));

document.getElementById("example-label").hidden = false;
options.hidden = false;
list.hidden = false;
