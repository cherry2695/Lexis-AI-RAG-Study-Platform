import { useState } from 'react';
import {
  Award,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  RefreshCw,
  HelpCircle,
  ChevronRight,
  Check,
  AlertCircle,
} from 'lucide-react';
import type { QuizQuestion } from '../../types/study';

interface StudyQuizPageProps {
  notebookTitle: string;
  quiz?: QuizQuestion[];
  onGenerateQuiz: () => void;
  isGenerating?: boolean;
}

export function StudyQuizPage({
  notebookTitle,
  quiz = [],
  onGenerateQuiz,
  isGenerating = false,
}: StudyQuizPageProps) {
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    return correct;
  };

  const answeredCount = Object.keys(userAnswers).length;
  const isAllAnswered = quiz.length > 0 && answeredCount === quiz.length;
  const score = calculateScore();
  const scorePercentage = quiz.length > 0 ? Math.round((score / quiz.length) * 100) : 0;

  const handleResetQuiz = () => {
    setUserAnswers({});
    setShowResults(false);
  };

  return (
    <div id="study-quiz-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <Award className="w-3 h-3 text-primary" /> Practice Exam Simulator
            </span>
            <span className="text-xs font-mono text-neutral-400">
              {quiz.length} Questions • {answeredCount} Answered
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Interactive Course Practice Exam
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Test your comprehension against realistic exam multiple-choice questions with immediate explanations grounded in your course materials.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleResetQuiz}
            disabled={answeredCount === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Exam</span>
          </button>

          <button
            type="button"
            onClick={onGenerateQuiz}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating Qs...' : 'Generate New Exam'}</span>
          </button>
        </div>
      </div>

      {quiz.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
          <Award className="w-10 h-10 text-primary mx-auto opacity-80" />
          <h3 className="text-base font-semibold text-[#E1E0CC]">No Practice Quiz Generated Yet</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Generate multiple-choice practice questions synthesized from your active lecture materials and textbook chapters.
          </p>
          <button
            type="button"
            onClick={onGenerateQuiz}
            className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
          >
            Generate Practice Quiz
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* SCORE BANNER (If results revealed or fully answered) */}
          {(showResults || isAllAnswered) && (
            <div className="rounded-3xl border border-primary/40 bg-gradient-to-r from-primary/15 via-[#1a1a15] to-[#121212] p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#E1E0CC]">Exam Results & Grading</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                      scorePercentage >= 75
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {scorePercentage >= 75 ? 'Passed' : 'Needs Review'}
                  </span>
                </div>
                <p className="text-xs text-gray-300 font-light">
                  You scored <strong className="text-primary font-bold text-sm">{score}</strong> out of{' '}
                  <strong className="text-white">{quiz.length}</strong> questions ({scorePercentage}%).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white cursor-pointer"
                >
                  Reset Answers
                </button>
                <button
                  type="button"
                  onClick={() => setShowResults(!showResults)}
                  className="px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
                >
                  {showResults ? 'Hide Breakdown' : 'Show Full Breakdown'}
                </button>
              </div>
            </div>
          )}

          {/* QUESTIONS LIST (Smooth full-page scroll) */}
          <div className="space-y-6">
            {quiz.map((q, idx) => {
              const selectedOpt = userAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-7 space-y-5 shadow-lg hover:border-white/20 transition-all"
                >
                  {/* Question header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 text-primary flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold text-[#E1E0CC] leading-relaxed">
                        {q.question}
                      </h3>
                    </div>

                    {isAnswered && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 shrink-0 ${
                          isCorrect
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Incorrect
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedOpt === optIdx;
                      const isOptionCorrect = optIdx === q.correctIndex;

                      let btnStyle = 'bg-[#181818] border-white/10 hover:border-white/20 text-gray-300';
                      if (isAnswered) {
                        if (isOptionCorrect) {
                          btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-medium';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-red-500/15 border-red-500 text-red-300 line-through';
                        } else {
                          btnStyle = 'bg-[#141414] border-white/5 text-gray-500 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-start gap-3 relative ${btnStyle}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center font-mono text-xs shrink-0 mt-0.5">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="flex-1 leading-relaxed">{opt}</span>

                          {isAnswered && isOptionCorrect && (
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Detailed Explanation */}
                  {isAnswered && (
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4.5 space-y-1.5 text-xs">
                      <span className="font-mono text-primary uppercase text-[10px] font-semibold flex items-center gap-1">
                        <HelpCircle className="w-3 h-3" /> Explanation & Solution:
                      </span>
                      <p className="text-gray-300 leading-relaxed font-light">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
