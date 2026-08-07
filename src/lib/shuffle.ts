import type { Question } from "../data/types";

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleOptions(question: Question): Question {
  if (Math.random() < 0.5) {
    return { ...question, optionA: question.optionB, optionB: question.optionA };
  }
  return question;
}

export function shuffleQuiz(questions: Question[]): Question[] {
  return shuffleArray(questions).map(shuffleOptions);
}
