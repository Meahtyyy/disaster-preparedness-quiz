import { describe, expect, it } from 'vitest';
import { categories, questions } from '../../src/content';
import type { QuizType } from '../../src/content/schema';

const quizTypes: QuizType[] = ['multiple-choice', 'scenario'];
const allowedSourceHosts = new Set(['www.fdma.go.jp', 'nrifd.fdma.go.jp', 'www.bousai.go.jp']);

describe('quiz content', () => {
  it('contains two initial categories', () => {
    expect(categories.map((category) => category.id)).toEqual(['earthquake', 'fire']);
  });

  it('contains five questions for each category and quiz type', () => {
    for (const category of categories) {
      for (const quizType of quizTypes) {
        const count = questions.filter(
          (question) => question.categoryId === category.id && question.type === quizType,
        ).length;
        expect(count, `${category.id}/${quizType}`).toBe(5);
      }
    }
  });

  it('uses unique question IDs', () => {
    const ids = questions.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has four choices and an existing correct choice for every question', () => {
    for (const question of questions) {
      expect(question.choices).toHaveLength(4);
      expect(question.choices.some((choice) => choice.id === question.correctChoiceId)).toBe(true);
    }
  });

  it('requires both Japanese and English text', () => {
    for (const question of questions) {
      expect(question.question.ja.length).toBeGreaterThan(0);
      expect(question.question.en.length).toBeGreaterThan(0);
      expect(question.explanation.ja.length).toBeGreaterThan(0);
      expect(question.explanation.en.length).toBeGreaterThan(0);
      for (const choice of question.choices) {
        expect(choice.text.ja.length).toBeGreaterThan(0);
        expect(choice.text.en.length).toBeGreaterThan(0);
      }
    }
  });

  it('requires situation text in scenario questions', () => {
    for (const question of questions.filter((item) => item.type === 'scenario')) {
      expect(question.situation?.ja.length).toBeGreaterThan(0);
      expect(question.situation?.en.length).toBeGreaterThan(0);
    }
  });

  it('uses HTTPS sources from approved official domains with checked dates', () => {
    for (const question of questions) {
      expect(question.sources.length).toBeGreaterThan(0);
      for (const source of question.sources) {
        const url = new URL(source.url);
        expect(url.protocol).toBe('https:');
        expect(allowedSourceHosts.has(url.host)).toBe(true);
        expect(source.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});
