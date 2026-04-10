import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import type { QuizState, QuizContextValue, AnswerValue, QuizResult } from '@/types';
import { calculateDimensionScores, calculateResult as computeResult } from '@/utils/scoring';
import { questions } from '@/data/questions';

// Initial state
const initialState: QuizState = {
  currentQuestionIndex: 0,
  answers: new Map(),
  isComplete: false,
  result: null,
};

// Load state from sessionStorage
function loadState(): QuizState {
  try {
    const saved = sessionStorage.getItem('ds3ti-quiz-state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        answers: new Map(parsed.answers || []),
      };
    }
  } catch (error) {
    console.error('Failed to load quiz state:', error);
  }
  return initialState;
}

// Save state to sessionStorage
function saveState(state: QuizState) {
  try {
    const toSave = {
      ...state,
      answers: Array.from(state.answers.entries()),
    };
    sessionStorage.setItem('ds3ti-quiz-state', JSON.stringify(toSave));
  } catch (error) {
    console.error('Failed to save quiz state:', error);
  }
}

// Action types
type QuizAction =
  | { type: 'ANSWER_QUESTION'; questionId: number; value: AnswerValue }
  | { type: 'NEXT_QUESTION' }
  | { type: 'PREV_QUESTION' }
  | { type: 'RESET' }
  | { type: 'SET_COMPLETE'; result: QuizResult };

// Reducer
function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'ANSWER_QUESTION':
      return {
        ...state,
        answers: new Map(state.answers).set(action.questionId, action.value),
      };
    case 'NEXT_QUESTION':
      return {
        ...state,
        currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, questions.length - 1),
      };
    case 'PREV_QUESTION':
      return {
        ...state,
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
      };
    case 'RESET':
      sessionStorage.removeItem('ds3ti-quiz-state');
      return initialState;
    case 'SET_COMPLETE':
      return {
        ...state,
        isComplete: true,
        result: action.result,
      };
    default:
      return state;
  }
}

// Context
const QuizContext = createContext<QuizContextValue | undefined>(undefined);

// Provider component
export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, null, loadState);

  // Save state on every change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const answerQuestion = useCallback((questionId: number, value: AnswerValue) => {
    dispatch({ type: 'ANSWER_QUESTION', questionId, value });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, []);

  const prevQuestion = useCallback(() => {
    dispatch({ type: 'PREV_QUESTION' });
  }, []);

  const canGoNext = state.currentQuestionIndex < questions.length - 1;
  const canGoPrev = state.currentQuestionIndex > 0;
  const progress = state.answers.size;

  const calculateResult = useCallback((): QuizResult => {
    const dimensionScores = calculateDimensionScores(state.answers);
    const result = computeResult(dimensionScores);
    dispatch({ type: 'SET_COMPLETE', result });
    return result;
  }, [state.answers]);

  const resetQuiz = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const contextValue: QuizContextValue = {
    state,
    answerQuestion,
    nextQuestion,
    prevQuestion,
    canGoNext,
    canGoPrev,
    progress,
    calculateResult,
    resetQuiz,
  };

  return <QuizContext.Provider value={contextValue}>{children}</QuizContext.Provider>;
}

// Hook
export function useQuizState(): QuizContextValue {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuizState must be used within a QuizProvider');
  }
  return context;
}
