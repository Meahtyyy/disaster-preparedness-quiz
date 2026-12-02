import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from '../../src/content/schema';
import {
  createInitialSession,
  getAccuracy,
  getCorrectCount,
  quizSessionReducer,
} from '../../src/features/quiz/quizSession';

const baseQuestion: QuizQuestion = {
  id: 'test-001',
  categoryId: 'earthquake',
  type: 'multiple-choice',
  question: { ja: '質問1', en: 'Question 1' },
  choices: [
    { id: 'a', text: { ja: 'A', en: 'A' } },
    { id: 'b', text: { ja: 'B', en: 'B' } },
    { id: 'c', text: { ja: 'C', en: 'C' } },
    { id: 'd', text: { ja: 'D', en: 'D' } },
  ],
  correctChoiceId: 'b',
  explanation: { ja: '解説', en: 'Explanation' },
  sources: [
    {
      title: 'source',
      publisher: 'publisher',
      url: 'https://example.com/source',
      checkedAt: '2026-12-02',
    },
  ],
};

const secondQuestion: QuizQuestion = {
  ...baseQuestion,
  id: 'test-002',
  correctChoiceId: 'c',
};

function answerFirstQuestion(state = createInitialSession([baseQuestion, secondQuestion])) {
  const selected = quizSessionReducer(state, { type: 'select-choice', choiceId: 'b' });
  return quizSessionReducer(selected, { type: 'confirm-answer' });
}

describe('quizSessionReducer', () => {
  it('creates an initial answering session', () => {
    const state = createInitialSession([baseQuestion]);
    expect(state.phase).toBe('answering');
    expect(state.currentIndex).toBe(0);
    expect(state.answers).toHaveLength(0);
  });

  it('does not confirm without a selected choice', () => {
    const state = createInitialSession([baseQuestion]);
    const next = quizSessionReducer(state, { type: 'confirm-answer' });
    expect(next).toEqual(state);
  });

  it('records a correct answer and enters explanation phase', () => {
    const state = answerFirstQuestion();
    expect(state.phase).toBe('explaining');
    expect(state.answers).toHaveLength(1);
    expect(state.answers[0]).toMatchObject({
      questionId: 'test-001',
      selectedChoiceId: 'b',
      correctChoiceId: 'b',
      isCorrect: true,
    });
  });

  it('prevents changing the selected choice after confirmation', () => {
    const state = answerFirstQuestion();
    const next = quizSessionReducer(state, { type: 'select-choice', choiceId: 'a' });
    expect(next.selectedChoiceId).toBe('b');
  });

  it('moves to the next question and finishes after the last explanation', () => {
    let state = answerFirstQuestion();
    state = quizSessionReducer(state, { type: 'next' });
    expect(state.currentIndex).toBe(1);
    expect(state.phase).toBe('answering');
    expect(state.selectedChoiceId).toBeNull();

    state = quizSessionReducer(state, { type: 'select-choice', choiceId: 'a' });
    state = quizSessionReducer(state, { type: 'confirm-answer' });
    state = quizSessionReducer(state, { type: 'next' });
    expect(state.phase).toBe('finished');
    expect(getCorrectCount(state.answers)).toBe(1);
    expect(getAccuracy(state.answers)).toBe(50);
  });

  it('restarts with the same questions', () => {
    let state = answerFirstQuestion();
    state = quizSessionReducer(state, { type: 'restart' });
    expect(state.phase).toBe('answering');
    expect(state.currentIndex).toBe(0);
    expect(state.answers).toHaveLength(0);
    expect(state.questions).toHaveLength(2);
  });
});
