import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CategoryIcon } from '../components/CategoryIcon';
import { categories, countQuestions } from '../content';
import { useSupportedLanguage } from '../lib/useSupportedLanguage';

const quizTypes = [
  {
    id: 'multiple-choice' as const,
    startKey: 'categories.startMultipleChoice',
  },
  {
    id: 'scenario' as const,
    startKey: 'categories.startScenario',
  },
];

export function CategorySelectPage() {
  const { t } = useTranslation();
  const language = useSupportedLanguage();

  return (
    <div>
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-950">{t('categories.title')}</h1>
        <p className="mt-2 text-lg text-slate-700">{t('categories.description')}</p>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        {categories.map((category) => (
          <article
            key={category.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start gap-4">
              <CategoryIcon icon={category.icon} />
              <div>
                <h2 className="text-2xl font-bold text-slate-950">{category.name[language]}</h2>
                <p className="mt-2 leading-relaxed text-slate-700">
                  {category.description[language]}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {quizTypes.map((quizType) => {
                const count = countQuestions(category.id, quizType.id);
                return (
                  <section key={quizType.id} className="rounded-xl bg-slate-50 p-4">
                    <h3 className="font-bold text-slate-900">
                      {t(`quizTypes.${quizType.id}.name`)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {t(`quizTypes.${quizType.id}.description`)}
                    </p>
                    <p className="mt-2 text-sm font-bold text-sky-900">
                      {t('categories.questionsCount', { count })}
                    </p>
                    <Link
                      to={`/quiz/${category.id}/${quizType.id}`}
                      className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-sky-700 px-4 py-2 text-center font-bold text-white no-underline hover:bg-sky-800"
                    >
                      {t(quizType.startKey)}
                    </Link>
                  </section>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
