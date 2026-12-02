import { useTranslation } from 'react-i18next';
import { SourceList } from '../../../components/SourceList';
import type { QuizQuestion } from '../../../content/schema';
import type { SupportedLanguage } from '../../../lib/language';
import type { AnswerRecord } from '../quizSession';

interface QuizExplanationProps {
  question: QuizQuestion;
  answer: AnswerRecord;
  language: SupportedLanguage;
  isLastQuestion: boolean;
  onNext: () => void;
}

export function QuizExplanation({
  question,
  answer,
  language,
  isLastQuestion,
  onNext,
}: QuizExplanationProps) {
  const { t } = useTranslation();
  const correctChoice = question.choices.find((choice) => choice.id === question.correctChoiceId);
  const selectedChoice = question.choices.find((choice) => choice.id === answer.selectedChoiceId);

  return (
    <div className="space-y-5">
      <div
        aria-live="polite"
        className={`rounded-xl border-2 p-4 ${
          answer.isCorrect ? 'border-green-700 bg-green-50' : 'border-red-700 bg-red-50'
        }`}
      >
        <p className={`text-xl font-bold ${answer.isCorrect ? 'text-green-900' : 'text-red-900'}`}>
          {answer.isCorrect ? t('quiz.correct') : t('quiz.incorrect')}
        </p>
      </div>

      <dl className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <dt className="text-sm font-bold text-slate-600">{t('quiz.yourAnswer')}</dt>
          <dd className="mt-1 text-lg text-slate-900">{selectedChoice?.text[language]}</dd>
        </div>
        <div>
          <dt className="text-sm font-bold text-slate-600">{t('quiz.correctAnswer')}</dt>
          <dd className="mt-1 text-lg font-bold text-slate-900">{correctChoice?.text[language]}</dd>
        </div>
      </dl>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-bold text-slate-900">{t('quiz.explanation')}</h2>
        <p className="mt-2 leading-relaxed text-slate-800">{question.explanation[language]}</p>
      </section>

      {question.caution ? (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <h2 className="text-lg font-bold text-amber-950">{t('quiz.caution')}</h2>
          <p className="mt-2 leading-relaxed text-amber-950">{question.caution[language]}</p>
        </section>
      ) : null}

      <SourceList sources={question.sources} />

      <button
        type="button"
        onClick={onNext}
        className="min-h-12 w-full rounded-xl bg-sky-700 px-5 py-3 text-lg font-bold text-white shadow-sm hover:bg-sky-800 sm:w-auto"
      >
        {isLastQuestion ? t('quiz.showResult') : t('quiz.next')}
      </button>
    </div>
  );
}
