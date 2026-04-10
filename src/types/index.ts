// Dimension identifiers
export type DimensionKey = 'combat' | 'exploration' | 'faith' | 'social';

// Each pole of a dimension
export interface DimensionPole {
  key: string;
  label: string;
  icon: string;
  description: string;
}

export interface Dimension {
  key: DimensionKey;
  label: string;
  poles: [DimensionPole, DimensionPole];
}

// Single question
export interface Question {
  id: number;
  dimension: DimensionKey;
  text: string;
  agreeDirection: 'left' | 'right';
  loreHint?: string;
}

// User's answers
export type AnswerValue = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Answer {
  questionId: number;
  value: AnswerValue;
}

// Computed scores per dimension
export interface DimensionScore {
  dimension: DimensionKey;
  dimensionLabel: string;
  leftScore: number;
  rightScore: number;
  leftPercent: number;
  rightPercent: number;
  leftPole: DimensionPole;
  rightPole: DimensionPole;
  dominantPole: DimensionPole;
}

// Matched character from DS3
export interface MatchedCharacter {
  name: string;
  nameEn: string;
  description: string;
}

// Final result
export interface QuizResult {
  typeCode: string;
  typeName: string;
  typeNameEn: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  matchedCharacters: MatchedCharacter[];
  compatibleTypes: string[];
  elementTheme: string;
  dimensionScores: DimensionScore[];
}

// Quiz state
export interface QuizState {
  currentQuestionIndex: number;
  answers: Map<number, AnswerValue>;
  isComplete: boolean;
  result: QuizResult | null;
}

// Quiz context value
export interface QuizContextValue {
  state: QuizState;
  answerQuestion: (questionId: number, value: AnswerValue) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  progress: number;
  calculateResult: () => QuizResult;
  resetQuiz: () => void;
}
