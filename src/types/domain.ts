export type Attempt = {
  id: string;
  name: string;
  completedAt: number;
  date?: string;
  packageNumber: number;
  type: string;
  scores: number[];
  answers: Record<string, number>;
};

export type QuestionData = {
  id: string | number;
  key: number;
  ref?: number;
  level?: number;
  topic: number;
  section?: number;
  title?: string;
  text: string;
  tip?: string;
  explanation?: string;
  options: string[][];
  weights?: number[];
};

export type QuizQuestion =
  | QuestionData
  | (Omit<QuestionData, "topic" | "section"> & {
      section: number;
      material: string;
      topic?: never;
    });
export type QuizItem = {
  q: QuizQuestion;
  order: number[];
  number?: number;
};

export type Answers = Record<string, number | undefined>;

export type ReaderProps = {
  index: number;
  stage?: string;
  focus: boolean;
  setFocus: (next: boolean) => void;
};

export type Topic = {
  id: string;
  title: string;
  icon: string;
  color: string;
  light: string;
  cue?: string;
  tip?: string;
  lead?: string;
  points?: string[][];
  question?: string;
  wrong?: string;
  right?: string;
  why?: string;
};
export type LessonData = QuestionData | TwkLesson;
export type TwkLesson = Pick<QuestionData, "key" | "options"> & {
  focus?: string;
  case: string;
  ask: string;
  steps: string[][];
  contrast: string[];
  trap: string;
};
export type Flashcard = {
  id: string;
  topic: number;
  front: string;
  back: string;
  body: string;
};
export type Course = {
  code: "tiu" | "twk" | "tkp";
  name: string;
  count: number;
  index: number;
  min: number;
  max: number;
  page?: number;
  sections: [string, number[]][];
};
export type ExamSession = {
  ids: (string | number)[];
  orders: number[][];
  pos: number;
  end: number;
  picks: Answers;
  score?: number;
};
export type LearningState = {
  goal: number;
  days: Record<string, { count: number; xp: number }>;
  cards: Record<string, { rank: number; due: number; chain: number }>;
  answers: Answers;
  flags: Record<string, boolean>;
  notes: Record<string, string>;
  marks: Record<string, number[]>;
  statuses: Record<string, string>;
  stats: Record<string, { count: number; hits: number }>;
  mistakes: Record<string, { pick: number | null; date: string }>;
  runs: (ExamSession & { date: string; score: number })[];
  exam?: ExamSession;
  last?: { i: number; s: number };
  size: number;
  dark: boolean;
};

export type TryOutSession = {
  end: number;
  index: number;
  answers: Answers;
  completed: boolean;
  completedAt?: number;
};
