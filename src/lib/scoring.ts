import type { Answers, Axis, Pole, Question } from "../data/types";

export interface AxisResult {
  axis: Axis;
  left: Pole;
  right: Pole;
  leftPercent: number;
  rightPercent: number;
  dominant: Pole;
}

export interface QuizResult {
  type: string;
  axes: AxisResult[];
}

const AXIS_ORDER: { axis: Axis; left: Pole; right: Pole }[] = [
  { axis: "EI", left: "E", right: "I" },
  { axis: "SN", left: "S", right: "N" },
  { axis: "TF", left: "T", right: "F" },
  { axis: "JP", left: "J", right: "P" },
];

export function computeResult(questions: Question[], answers: Answers): QuizResult {
  const tally: Record<Pole, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const question of questions) {
    const choice = answers[question.id];
    if (!choice) continue;
    const pole = choice === "A" ? question.optionA.pole : question.optionB.pole;
    tally[pole] += 1;
  }

  const axes: AxisResult[] = AXIS_ORDER.map(({ axis, left, right }) => {
    const total = tally[left] + tally[right];
    const leftPercent = total === 0 ? 50 : Math.round((tally[left] / total) * 100);
    const rightPercent = 100 - leftPercent;
    const dominant = tally[left] >= tally[right] ? left : right;
    return { axis, left, right, leftPercent, rightPercent, dominant };
  });

  const type = axes.map((a) => a.dominant).join("");

  return { type, axes };
}
