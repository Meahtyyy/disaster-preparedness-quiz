import { useTranslation } from 'react-i18next';
import type { QuizQuestion } from '../content/schema';

export function SourceList({ sources }: { sources: QuizQuestion['sources'] }) {
  const { t } = useTranslation();

  return (
    <section className="rounded-xl bg-slate-50 p-4">
      <h3 className="text-base font-bold text-slate-900">{t('quiz.sources')}</h3>
      <ul className="mt-2 space-y-2 text-sm">
        {sources.map((source) => (
          <li key={`${source.title}-${source.url}`}>
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900"
            >
              {source.title}
            </a>
            <span className="text-slate-600"> / {source.publisher}</span>
            <span className="block text-xs text-slate-500">
              {t('quiz.checkedAt')}: {source.checkedAt}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
