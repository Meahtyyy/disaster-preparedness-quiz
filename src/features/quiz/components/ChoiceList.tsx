import type { QuizQuestion } from '../../../content/schema';
import type { SupportedLanguage } from '../../../lib/language';

interface ChoiceListProps {
  question: QuizQuestion;
  selectedChoiceId: string | null;
  language: SupportedLanguage;
  onSelect: (choiceId: string) => void;
}

export function ChoiceList({ question, selectedChoiceId, language, onSelect }: ChoiceListProps) {
  return (
    <div className="grid gap-3" role="group" aria-label={question.question[language]}>
      {question.choices.map((choice) => {
        const selected = selectedChoiceId === choice.id;
        return (
          <button
            key={choice.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(choice.id)}
            className={`flex min-h-14 w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-base shadow-sm transition-colors sm:text-lg ${
              selected
                ? 'border-sky-700 bg-sky-50 text-sky-950'
                : 'border-slate-300 bg-white text-slate-800 hover:border-sky-500 hover:bg-sky-50/60'
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                selected
                  ? 'border-sky-700 bg-sky-700 text-white'
                  : 'border-slate-400 bg-white text-slate-700'
              }`}
            >
              {choice.id.toUpperCase()}
            </span>
            <span>{choice.text[language]}</span>
          </button>
        );
      })}
    </div>
  );
}
