export const ROUND_LENGTH = 10;

const OPERATIONS = [
  {
    symbol: "+",
    make: (random) => {
      const left = randomInt(1, 30, random);
      const right = randomInt(1, 30, random);
      return { left, right, answer: left + right };
    },
  },
  {
    symbol: "−",
    make: (random) => {
      const left = randomInt(2, 30, random);
      const right = randomInt(1, left, random);
      return { left, right, answer: left - right };
    },
  },
  {
    symbol: "×",
    make: (random) => {
      const left = randomInt(2, 12, random);
      const right = randomInt(2, 12, random);
      return { left, right, answer: left * right };
    },
  },
  {
    symbol: "÷",
    make: (random) => {
      const answer = randomInt(2, 12, random);
      const right = randomInt(2, 12, random);
      return { left: answer * right, right, answer };
    },
  },
];

function randomInt(min, max, random) {
  return Math.floor(random() * (max - min + 1)) + min;
}

export function createQuestion(random = Math.random) {
  const operation = OPERATIONS[randomInt(0, OPERATIONS.length - 1, random)];
  return { ...operation.make(random), symbol: operation.symbol };
}

export function createRound(random = Math.random) {
  return {
    index: 0,
    score: 0,
    question: createQuestion(random),
    feedback: null,
    complete: false,
  };
}

export function submitAnswer(round, rawAnswer) {
  if (round.complete || round.feedback !== null) return round;
  const answer = Number(rawAnswer);
  const correct =
    rawAnswer !== "" &&
    Number.isFinite(answer) &&
    answer === round.question.answer;
  return {
    ...round,
    score: round.score + (correct ? 1 : 0),
    feedback: { correct, answer: round.question.answer },
  };
}

export function advanceRound(round, random = Math.random) {
  if (round.feedback === null || round.complete) return round;
  const index = round.index + 1;
  if (index >= ROUND_LENGTH) return { ...round, index, complete: true };
  return { ...round, index, question: createQuestion(random), feedback: null };
}
