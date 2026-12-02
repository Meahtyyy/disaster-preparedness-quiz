import categoriesJson from './categories.json';
import earthquakeQuestions from './questions/earthquake.json';
import fireQuestions from './questions/fire.json';
import {
  categorySchema,
  questionSchema,
  validateUniqueIds,
  type QuizCategory,
  type QuizQuestion,
  type QuizType,
} from './schema';
import { z } from 'zod';

export const categories: QuizCategory[] = z.array(categorySchema).parse(categoriesJson);
export const questions: QuizQuestion[] = z
  .array(questionSchema)
  .parse([...earthquakeQuestions, ...fireQuestions]);

validateUniqueIds(questions);

const categoryIds = new Set(categories.map((category) => category.id));
for (const question of questions) {
  if (!categoryIds.has(question.categoryId)) {
    throw new Error(`Question ${question.id} references unknown category ${question.categoryId}`);
  }
}

export function getCategory(categoryId: string | undefined) {
  return categories.find((category) => category.id === categoryId);
}

export function getQuestions(categoryId: string, quizType: QuizType) {
  return questions.filter(
    (question) => question.categoryId === categoryId && question.type === quizType,
  );
}

export function countQuestions(categoryId: string, quizType: QuizType) {
  return getQuestions(categoryId, quizType).length;
}
