import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

interface TestQuestion {
  categoryId: string;
  type: string;
  correctChoiceId: string;
  choices: Array<{ id: string; text: { ja: string } }>;
}

function readQuestions(fileName: string): TestQuestion[] {
  return JSON.parse(
    readFileSync(new URL(`../../src/content/questions/${fileName}`, import.meta.url), 'utf-8'),
  ) as TestQuestion[];
}

const questions = [...readQuestions('earthquake.json'), ...readQuestions('fire.json')];

test.describe('home and language switching', () => {
  test('switches to English and keeps the setting after reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'クイズで楽しく防災を学ぼう' })).toBeVisible();

    await page.getByLabel('表示言語').selectOption('en');
    await expect(
      page.getByRole('heading', { name: 'Learn disaster preparedness through quizzes' }),
    ).toBeVisible();

    await page.reload();
    await expect(
      page.getByRole('heading', { name: 'Learn disaster preparedness through quizzes' }),
    ).toBeVisible();
  });

  test('home page has no automatically detectable accessibility violations', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('quiz flow', () => {
  test('completes an earthquake multiple-choice quiz', async ({ page }) => {
    const quizQuestions = questions.filter(
      (question) => question.categoryId === 'earthquake' && question.type === 'multiple-choice',
    );

    await page.goto('/#/quiz/earthquake/multiple-choice');

    for (const question of quizQuestions) {
      const correctText = question.choices.find((choice) => choice.id === question.correctChoiceId)
        ?.text.ja;
      expect(correctText).toBeTruthy();
      await page.locator('button').filter({ hasText: correctText! }).first().click();
      await page.getByRole('button', { name: '回答を確定する' }).click();
      await expect(page.getByText('正解です')).toBeVisible();
      await page
        .getByRole('button', {
          name: question === quizQuestions.at(-1) ? '結果を見る' : '次の問題へ',
        })
        .click();
    }

    await expect(page.getByRole('heading', { name: '学習結果' })).toBeVisible();
    await expect(page.getByText('5問中 5問正解')).toBeVisible();
    await expect(page.getByText('正答率 100%')).toBeVisible();
  });

  test('prevents confirmation before selecting an answer', async ({ page }) => {
    await page.goto('/#/quiz/fire/scenario');
    await expect(page.getByRole('button', { name: '回答を確定する' })).toBeDisabled();
  });
});
