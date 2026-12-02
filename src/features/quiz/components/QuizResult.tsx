import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { AnswerRecord } from '../quizSession';
import { getAccuracy, getCorrectCount } from '../quizSession';

interface QuizResultProps {
  answers: AnswerRecord[];
  onRetry: () => void;
}

export function QuizResult({ answers, onRetry }: QuizResultProps) {
  const { t } = useTranslation();
  const correct = getCorrectCount(answers);
  const total = answers.length;
  const accuracy = getAccuracy(answers);
  const messageKey =
    accuracy >= 80
      ? 'quiz.resultExcellent'
      : accuracy >= 50
        ? 'quiz.resultGood'
        : 'quiz.resultRetry';

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-8">
      <h1 className="text-3xl font-bold text-slate-950">{t('quiz.resultTitle')}</h1>
      <p className="mt-6 text-2xl font-bold text-sky-900">
        {t('quiz.resultSummary', { correct, total })}
      </p>
      <p className="mt-2 text-xl text-slate-700">{t('quiz.accuracy', { rate: accuracy })}</p>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-slate-700">{t(messageKey)}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onRetry}
          className="min-h-12 rounded-xl bg-sky-700 px-5 py-3 font-bold text-white hover:bg-sky-800"
        >
          {t('quiz.retry')}
        </button>
        <Link
          to="/categories"
          className="flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800 no-underline hover:bg-slate-100"
        >
          {t('quiz.backCategories')}
        </Link>
        <Link
          to="/"
          className="flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800 no-underline hover:bg-slate-100"
        >
          {t('quiz.backHome')}
        </Link>
      </div>
    </section>
  );
}
