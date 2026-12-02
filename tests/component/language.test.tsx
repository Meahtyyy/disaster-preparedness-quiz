import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../src/app/App';
import i18n from '../../src/i18n';
import { LANGUAGE_STORAGE_KEY } from '../../src/lib/language';

describe('language switching', () => {
  beforeEach(() => {
    window.localStorage.clear();
    void i18n.changeLanguage('ja');
  });

  it('shows Japanese by default and switches the UI to English', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'クイズで楽しく防災を学ぼう' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('表示言語'), { target: { value: 'en' } });
    await i18n.changeLanguage('en');

    expect(
      await screen.findByRole('heading', { name: 'Learn disaster preparedness through quizzes' }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
  });
});
