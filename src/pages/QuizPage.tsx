import { useEffect, useReducer, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { CategoryIcon } from '../components/CategoryIcon';
import { getCategory, getQuestions } from '../content';
import { quizTypeSchema, type QuizCategory, type QuizType } from '../content/schema';
import { ChoiceList } from '../features/quiz/components/ChoiceList';
import { QuizExplanation } from '../features/quiz/components/QuizExplanation';
import { QuizResult } from '../features/quiz/components/QuizResult';
import { createInitialSession, quizSessionReducer } from '../features/quiz/quizSession';
import { useSupportedLanguage } from '../lib/useSupportedLanguage';

export function QuizPage() {
  const { categoryId, quizType: quizTypeParam } = useParams();
  const category = getCategory(categoryId);
  const parsedQuizType = quizTypeSchema.safeParse(quizTypeParam);

  if (!category || !parsedQuizType.success) {
    return <NoQuestions />;
  }

  return (
    <QuizSession
      key={`${category.id}-${parsedQuizType.data}`}
      category={category}
      quizType={parsedQuizType.data}
    />
  );
}

function NoQuestions() {
  const { t } = useTranslation();
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-950">{t('quiz.noQuestionsTitle')}</h1>
      <p className="mt-3 text-slate-700">{t('quiz.noQuestionsBody')}</p>
      <Link
        to="/categories"
        className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-sky-700 px-5 py-3 font-bold text-white no-underline hover:bg-sky-800"
      >
        {t('quiz.backCategories')}
      </Link>
    </section>
  );
}

function QuizSession({ category, quizType }: { category: QuizCategory; quizType: QuizType }) {
  const { t } = useTranslation();
  const language = useSupportedLanguage();
  const quizQuestions = getQuestions(category.id, quizType);
  const [state, dispatch] = useReducer(quizSessionReducer, quizQuestions, createInitialSession);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const currentQuestion = state.questions[state.currentIndex];
  const currentAnswer = state.answers[state.currentIndex];

  useEffect(() => {
    headingRef.current?.focus();
  }, [state.currentIndex, state.phase]);

  if (quizQuestions.length === 0 || !currentQuestion) {
    return <NoQuestions />;
  }

  if (state.phase === 'finished') {
    return <QuizResult answers={state.answers} onRetry={() => dispatch({ type: 'restart' })} />;
  }

  const total = state.questions.length;
  const isLastQuestion = state.currentIndex === total - 1;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-sm">
          <CategoryIcon icon={category.icon} />
          <div>
            <p className="text-sm font-bold text-slate-900">{category.name[language]}</p>
            <p className="text-xs text-slate-600">{t(`quizTypes.${quizType}.name`)}</p>
          </div>
        </div>
        <p className="rounded-full bg-sky-100 px-4 py-2 text-sm font-bold text-sky-900">
          {t('quiz.progress', { current: state.currentIndex + 1, total })}
        </p>
      </div>

      <h1 ref={headingRef} tabIndex={-1} className="sr-only">
        {currentQuestion.question[language]}
      </h1>

      {state.phase === 'answering' ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          {currentQuestion.situation ? (
            <div className="mb-5 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <h2 className="text-sm font-bold uppercase tracking-wide text-sky-900">
                {t('quiz.scenarioLabel')}
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-slate-900">
                {currentQuestion.situation[language]}
              </p>
            </div>
          ) : null}

          <h2 className="text-2xl font-bold leading-snug text-slate-950">
            {currentQuestion.question[language]}
          </h2>
          <p className="mt-2 text-slate-600">{t('quiz.selectPrompt')}</p>

          <div className="mt-6">
            <ChoiceList
              question={currentQuestion}
              selectedChoiceId={state.selectedChoiceId}
              language={language}
              onSelect={(choiceId) => dispatch({ type: 'select-choice', choiceId })}
            />
          </div>

          <button
            type="button"
            disabled={!state.selectedChoiceId}
            onClick={() => dispatch({ type: 'confirm-answer' })}
            className="mt-6 min-h-12 w-full rounded-xl bg-sky-700 px-5 py-3 text-lg font-bold text-white shadow-sm enabled:hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 sm:w-auto"
          >
            {t('quiz.confirm')}
          </button>
        </section>
      ) : null}

      {state.phase === 'explaining' && currentAnswer ? (
        <QuizExplanation
          question={currentQuestion}
          answer={currentAnswer}
          language={language}
          isLastQuestion={isLastQuestion}
          onNext={() => dispatch({ type: 'next' })}
        />
      ) : null}
    </div>
  );
}
