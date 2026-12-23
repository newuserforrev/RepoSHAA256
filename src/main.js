import {
  advanceRound,
  createRound,
  ROUND_LENGTH,
  submitAnswer,
} from "./game.js";
import "./style.css";

const app = document.querySelector("#app");
let round = createRound();

function render() {
  app.innerHTML = round.complete ? resultsView() : gameView();
  if (round.complete) {
    document.querySelector("#play-again").addEventListener("click", () => {
      round = createRound();
      render();
    });
    return;
  }

  const form = document.querySelector("#answer-form");
  const input = document.querySelector("#answer");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (round.feedback) {
      round = advanceRound(round);
    } else {
      round = submitAnswer(round, input.value.trim());
    }
    render();
  });
  input?.focus();
}

function gameView() {
  const feedback = round.feedback
    ? `<div class="feedback ${round.feedback.correct ? "is-correct" : "is-incorrect"}" role="status">
        <span class="feedback-mark" aria-hidden="true">${round.feedback.correct ? "✓" : "↗"}</span>
        <span>${round.feedback.correct ? "You got it!" : `The answer is ${round.feedback.answer}.`}</span>
      </div>`
    : "";
  const isLast = round.index === ROUND_LENGTH - 1;

  return `<main class="shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Number Nook home"><span class="brand-mark" aria-hidden="true">n.</span> number nook</a>
      <span class="round-label">QUICK PRACTICE</span>
    </header>
    <section class="game-card" aria-labelledby="game-title">
      <div class="game-intro">
        <p class="eyebrow">A LITTLE BRAIN BREAK</p>
        <h1 id="game-title">Make it <em>add up.</em></h1>
        <p class="intro-copy">Ten questions. No rush. Just you and the numbers.</p>
      </div>
      <div class="progress-row">
        <span>Question <strong>${round.index + 1}</strong> of ${ROUND_LENGTH}</span>
        <span class="score-pill"><span aria-hidden="true">✦</span> ${round.score} points</span>
      </div>
      <div class="progress-track" role="progressbar" aria-label="Round progress" aria-valuemin="0" aria-valuemax="${ROUND_LENGTH}" aria-valuenow="${round.index}"><span style="width:${(round.index / ROUND_LENGTH) * 100}%"></span></div>
      <div class="question" aria-label="${round.question.left} ${round.question.symbol} ${round.question.right}">
        <span>${round.question.left}</span><span class="operator">${round.question.symbol}</span><span>${round.question.right}</span><span class="equals">=</span><span class="question-mark">?</span>
      </div>
      <form id="answer-form" class="answer-form">
        <label for="answer">Your answer</label>
        <div class="answer-row">
          <input id="answer" name="answer" type="number" inputmode="numeric" autocomplete="off" placeholder="Type a number" ${round.feedback ? "disabled" : "required"} aria-describedby="answer-hint" />
          <button class="primary-button" type="submit">${round.feedback ? (isLast ? "See my score" : "Next question") : "Check answer"}<span aria-hidden="true">→</span></button>
        </div>
        <p class="hint" id="answer-hint">A little thinking goes a long way.</p>
      </form>
      ${feedback}
      <div class="card-footer"><span><span class="sparkle" aria-hidden="true">✳</span> Take it one question at a time</span><span>${round.index + 1} / ${ROUND_LENGTH}</span></div>
    </section>
    <footer class="page-footer">MADE FOR CURIOUS MINDS <span aria-hidden="true">·</span> NO TIMER, JUST GOOD TIMES</footer>
  </main>`;
}

function resultsView() {
  const message =
    round.score === ROUND_LENGTH
      ? "Perfectly done!"
      : round.score >= 7
        ? "Look at you go!"
        : "Every bit counts!";
  return `<main class="shell">
    <header class="topbar"><a class="brand" href="#" aria-label="Number Nook home"><span class="brand-mark" aria-hidden="true">n.</span> number nook</a><span class="round-label">ROUND COMPLETE</span></header>
    <section class="game-card results-card" aria-labelledby="result-title">
      <div class="result-spark" aria-hidden="true">✦</div>
      <p class="eyebrow">THAT'S A WRAP</p>
      <h1 id="result-title">${message}</h1>
      <p class="intro-copy">You showed up for your brain. That's a win.</p>
      <div class="score-summary"><span class="score-number">${round.score}<small> / ${ROUND_LENGTH}</small></span><span class="score-caption">correct answers</span></div>
      <p class="result-note">${round.score === ROUND_LENGTH ? "You nailed every single one." : `You got ${round.score} out of ${ROUND_LENGTH} right this round.`} Ready for another go?</p>
      <button class="primary-button replay-button" id="play-again" type="button">Play again <span aria-hidden="true">↻</span></button>
    </section>
    <footer class="page-footer">MADE FOR CURIOUS MINDS <span aria-hidden="true">·</span> NO TIMER, JUST GOOD TIMES</footer>
  </main>`;
}

render();
