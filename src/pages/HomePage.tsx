import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeroIllustration } from '../components/HeroIllustration';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <section className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-sky-50 to-emerald-50 p-6 shadow-sm sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-sky-950 sm:text-5xl">
            {t('home.heroTitle')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
            {t('home.heroDescription')}
          </p>
          <Link
            to="/categories"
            className="mt-7 inline-flex min-h-14 items-center justify-center rounded-xl bg-sky-700 px-7 py-3 text-lg font-bold text-white no-underline shadow-sm hover:bg-sky-800"
          >
            {t('home.start')}
          </Link>
        </div>
        <div className="flex justify-center">
          <HeroIllustration />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <FeatureCard title={t('home.featureQuizTitle')} body={t('home.featureQuizBody')} />
        <FeatureCard title={t('home.featureLanguageTitle')} body={t('home.featureLanguageBody')} />
        <FeatureCard title={t('home.featureSourceTitle')} body={t('home.featureSourceBody')} />
      </section>

      <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 sm:p-6">
        <h2 className="text-xl font-bold text-amber-950">{t('home.disclaimerTitle')}</h2>
        <p className="mt-2 leading-relaxed text-amber-950">{t('home.disclaimerBody')}</p>
      </section>
    </div>
  );
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-950">{title}</h2>
      <p className="mt-2 leading-relaxed text-slate-700">{body}</p>
    </article>
  );
}
