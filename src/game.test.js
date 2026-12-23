import { describe, expect, it } from "vitest";
import {
  advanceRound,
  createQuestion,
  createRound,
  ROUND_LENGTH,
  submitAnswer,
} from "./game.js";

function sequenceRandom(values) {
  let index = 0;
  return () => values[index++ % values.length];
}

describe("createQuestion", () => {
  it.each([
    [0, "+", 1, 1, 2],
    [0.3, "−", 2, 1, 1],
    [0.55, "×", 2, 2, 4],
    [0.8, "÷", 4, 2, 2],
  ])(
    "creates a valid %s question",
    (operationRandom, symbol, left, right, answer) => {
      const random = sequenceRandom([operationRandom, 0, 0]);
      const question = createQuestion(random);
      expect(question).toEqual({ symbol, left, right, answer });
      expect(Number.isInteger(question.answer)).toBe(true);
      if (symbol === "−")
        expect(question.left).toBeGreaterThanOrEqual(question.right);
    },
  );
});

describe("round flow", () => {
  it("awards one point for correct answers and reveals wrong answers without points", () => {
    const round = {
      ...createRound(),
      question: { left: 4, right: 2, symbol: "+", answer: 6 },
    };
    const correct = submitAnswer(round, "6");
    expect(correct.score).toBe(1);
    expect(correct.feedback).toEqual({ correct: true, answer: 6 });

    const incorrect = submitAnswer(
      { ...round, question: { ...round.question, answer: 7 } },
      "6",
    );
    expect(incorrect.score).toBe(0);
    expect(incorrect.feedback).toEqual({ correct: false, answer: 7 });
  });

  it("does not score empty or repeated submissions", () => {
    const round = { ...createRound(), question: { answer: 6 } };
    expect(submitAnswer(round, "").score).toBe(0);
    const answered = submitAnswer(round, "6");
    expect(submitAnswer(answered, "6")).toBe(answered);
  });

  it("advances through ten questions and completes with the accumulated score", () => {
    let round = createRound(sequenceRandom([0, 0, 0]));
    for (let index = 0; index < ROUND_LENGTH; index += 1) {
      round = submitAnswer(round, String(round.question.answer));
      round = advanceRound(round, sequenceRandom([0, 0, 0]));
    }
    expect(round.complete).toBe(true);
    expect(round.score).toBe(ROUND_LENGTH);
    expect(round.index).toBe(ROUND_LENGTH);
  });

  it("starts a fresh round with reset score and progress", () => {
    const round = createRound(sequenceRandom([0, 0, 0]));
    const answered = submitAnswer(round, String(round.question.answer));
    const completed = advanceRound({ ...answered, index: ROUND_LENGTH - 1 });
    const fresh = createRound(sequenceRandom([0, 0, 0]));
    expect(completed.complete).toBe(true);
    expect(fresh).toMatchObject({
      index: 0,
      score: 0,
      feedback: null,
      complete: false,
    });
  });
});
