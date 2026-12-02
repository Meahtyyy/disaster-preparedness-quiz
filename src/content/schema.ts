import { z } from 'zod';

const localizedTextSchema = z.object({
  ja: z.string().min(1),
  en: z.string().min(1),
});

const urlSchema = z.string().refine((value) => URL.canParse(value), {
  message: 'Invalid URL',
});

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

export const sourceSchema = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: urlSchema,
  checkedAt: dateSchema,
});

export const quizTypeSchema = z.enum(['multiple-choice', 'scenario']);
export type QuizType = z.infer<typeof quizTypeSchema>;

export const categorySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: localizedTextSchema,
  description: localizedTextSchema,
  icon: z.enum(['earthquake', 'fire']),
});
export type QuizCategory = z.infer<typeof categorySchema>;

export const choiceSchema = z.object({
  id: z.string().regex(/^[a-z]$/),
  text: localizedTextSchema,
});

export const questionSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    categoryId: z.string().regex(/^[a-z0-9-]+$/),
    type: quizTypeSchema,
    difficulty: z.enum(['basic']).optional(),
    question: localizedTextSchema,
    situation: localizedTextSchema.optional(),
    choices: z.array(choiceSchema).length(4),
    correctChoiceId: z.string().regex(/^[a-z]$/),
    explanation: localizedTextSchema,
    caution: localizedTextSchema.optional(),
    sources: z.array(sourceSchema).min(1),
  })
  .superRefine((question, ctx) => {
    const choiceIds = new Set(question.choices.map((choice) => choice.id));
    if (!choiceIds.has(question.correctChoiceId)) {
      ctx.addIssue({
        code: 'custom',
        message: `correctChoiceId ${question.correctChoiceId} does not exist in choices`,
      });
    }
    if (question.type === 'scenario' && !question.situation) {
      ctx.addIssue({
        code: 'custom',
        message: 'scenario questions require situation text',
      });
    }
  });
export type QuizQuestion = z.infer<typeof questionSchema>;

export function validateUniqueIds(questions: QuizQuestion[]) {
  const ids = questions.map((question) => question.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length > 0) {
    throw new Error(`Duplicate question IDs: ${[...new Set(duplicates)].join(', ')}`);
  }
}
