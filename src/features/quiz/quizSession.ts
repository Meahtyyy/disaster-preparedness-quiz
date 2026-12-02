import type { QuizQuestion } from '../../content/schema';

export type QuizPhase = 'answering' | 'explaining' | 'finished';

export interface AnswerRecord {
  questionId: string;
  selectedChoiceId: string;
  correctChoiceId: string;
  isCorrect: boolean;
}

export interface QuizSessionState {
  questions: QuizQuestion[];
  currentIndex: number;
  selectedChoiceId: string | null;
  phase: QuizPhase;
  answers: AnswerRecord[];
}

export type QuizSessionAction =
  | { type: 'select-choice'; choiceId: string }
  | { type: 'confirm-answer' }
  | { type: 'next' }
  | { type: 'restart' };

export function createInitialSession(questions: QuizQuestion[]): QuizSessionState {
  return {
    questions,
    currentIndex: 0,
    selectedChoiceId: null,
    phase: 'answering',
    answers: [],
  };
}

export function quizSessionReducer(
  state: QuizSessionState,
  action: QuizSessionAction,
): QuizSessionState {
  switch (action.type) {
    case 'select-choice': {
      if (state.phase !== 'answering') return state;
      return { ...state, selectedChoiceId: action.choiceId };
    }
    case 'confirm-answer': {
      if (state.phase !== 'answering' || !state.selectedChoiceId) return state;
      const question = state.questions[state.currentIndex];
      if (!question) return state;

      const answer: AnswerRecord = {
        questionId: question.id,
        selectedChoiceId: state.selectedChoiceId,
        correctChoiceId: question.correctChoiceId,
        isCorrect: state.selectedChoiceId === question.correctChoiceId,
      };

      return {
        ...state,
        phase: 'explaining',
        answers: [...state.answers, answer],
      };
    }
    case 'next': {
      if (state.phase !== 'explaining') return state;
      if (state.currentIndex >= state.questions.length - 1) {
        return { ...state, phase: 'finished' };
      }
      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        selectedChoiceId: null,
        phase: 'answering',
      };
    }
    case 'restart':
      return createInitialSession(state.questions);
    default:
      return state;
  }
}

export function getCorrectCount(answers: AnswerRecord[]) {
  return answers.filter((answer) => answer.isCorrect).length;
}

export function getAccuracy(answers: AnswerRecord[]) {
  if (answers.length === 0) return 0;
  return Math.round((getCorrectCount(answers) / answers.length) * 100);
}
