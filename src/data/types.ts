export type Pole = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";
export type Axis = "EI" | "SN" | "TF" | "JP";

export interface QuestionOption {
  text: string;
  pole: Pole;
}

export interface Question {
  id: string;
  axis: Axis;
  optionA: QuestionOption;
  optionB: QuestionOption;
}

export type Answers = Record<string, "A" | "B">;
