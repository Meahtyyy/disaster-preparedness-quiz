import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
      <h1 className="text-3xl font-bold text-slate-950">{t('notFound.title')}</h1>
      <p className="mt-3 text-slate-700">{t('notFound.body')}</p>
      <Link
        to="/"
        className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-sky-700 px-5 py-3 font-bold text-white no-underline hover:bg-sky-800"
      >
        {t('notFound.home')}
      </Link>
    </section>
  );
}
