import { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  HelpCircle,
  Clock,
  Layers,
  Award,
  FileText,
  RotateCw,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  XCircle,
  Copy,
  Check,
} from 'lucide-react';
import type {
  StudyStudioTool,
  FlashcardItem,
  QuizQuestion,
  StudyGuideSection,
  AudioPodcastDialogue,
} from '../../types/study';

interface StudyStudioPanelProps {
  activeTool: StudyStudioTool;
  onChangeTool: (tool: StudyStudioTool) => void;
  flashcards?: FlashcardItem[];
  quiz?: QuizQuestion[];
  studyGuide?: StudyGuideSection[];
  faq?: { question: string; answer: string }[];
  briefingDoc?: string;
  timeline?: { dateOrPhase: string; event: string; significance: string }[];
  onGenerateTool: (tool: StudyStudioTool) => void;
  isGenerating: boolean;
}

export function StudyStudioPanel({
  activeTool,
  onChangeTool,
  flashcards = [],
  quiz = [],
  studyGuide = [],
  faq = [],
  briefingDoc = '',
  timeline = [],
  onGenerateTool,
  isGenerating,
}: StudyStudioPanelProps) {
  // Flashcards state
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCardIds, setKnownCardIds] = useState<Set<string>>(new Set());

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showQuizScore, setShowQuizScore] = useState(false);

  // Copied state
  const [copied, setCopied] = useState(false);

  const toolsList: { id: StudyStudioTool; name: string; icon: any; count?: number }[] = [
    { id: 'study_guide', name: 'Study Guide', icon: BookOpen, count: studyGuide.length },
    { id: 'flashcards', name: 'Flashcards', icon: Layers, count: flashcards.length },
    { id: 'quiz', name: 'Practice Quiz', icon: Award, count: quiz.length },
    { id: 'faq', name: 'Exam FAQs', icon: HelpCircle, count: faq.length },
    { id: 'briefing_doc', name: 'Briefing Doc', icon: FileText },
    { id: 'timeline', name: 'Key Timeline', icon: Clock, count: timeline.length },
  ];

  const handleCopyMarkdown = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const calculateQuizScore = () => {
    let score = 0;
    quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <div id="study-studio-panel" className="h-full flex flex-col bg-[#0c0c0c] border-l border-white/10 overflow-hidden">
      {/* Top Header & Tool Switcher */}
      <div className="p-4 border-b border-white/10 bg-[#101010] shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-[#E1E0CC]">Notebook Studio Tools</h2>
          </div>
          <button
            type="button"
            onClick={() => onGenerateTool(activeTool)}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/15 border border-primary/30 hover:bg-primary/25 text-primary text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating...' : 'Re-generate'}</span>
          </button>
        </div>

        {/* Horizontal Tool Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {toolsList.map((t) => {
            const Icon = t.icon;
            const isActive = activeTool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTool(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary text-black shadow-sm font-semibold'
                    : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#E1E0CC]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.name}</span>
                {typeof t.count === 'number' && t.count > 0 && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-gray-300'
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 scrollbar-thin scrollbar-thumb-white/10">
        {/* 1. STUDY GUIDE VIEW */}
        {activeTool === 'study_guide' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Exam Preparation Guide ({studyGuide.length} Modules)
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopyMarkdown(
                    studyGuide
                      .map(
                        (s) =>
                          `# ${s.title}\n\n${s.summary}\n\n**Key Concepts:**\n${s.keyConcepts.map((c) => `- ${c}`).join('\n')}\n\n**Exam Tips:**\n${s.examTips.map((t) => `- ${t}`).join('\n')}`
                      )
                      .join('\n\n---\n\n')
                  )
                }
                className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Export Markdown'}</span>
              </button>
            </div>

            {studyGuide.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No study guide generated yet. Click "Re-generate" above.
              </div>
            ) : (
              studyGuide.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-4.5 space-y-3 shadow-md"
                >
                  <h3 className="text-sm font-semibold text-primary">{sec.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{sec.summary}</p>

                  {/* Key concepts */}
                  {sec.keyConcepts?.length > 0 && (
                    <div className="pt-2">
                      <h4 className="text-[11px] font-mono uppercase text-gray-400 mb-1.5">
                        High-Yield Concepts
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {sec.keyConcepts.map((c, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-200"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Exam tips */}
                  {sec.examTips?.length > 0 && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-amber-400 text-[11px] font-mono">
                        <span>EXAM TRAP / PRO TIP</span>
                      </div>
                      {sec.examTips.map((tip, i) => (
                        <p key={i} className="leading-relaxed">
                          • {tip}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* 2. INTERACTIVE FLASHCARDS VIEW */}
        {activeTool === 'flashcards' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
              <span className="font-mono uppercase text-gray-400">
                Card {flashcards.length > 0 ? currentCardIndex + 1 : 0} of {flashcards.length}
              </span>
              <span className="font-mono text-emerald-400">
                Mastered: {knownCardIds.size}/{flashcards.length}
              </span>
            </div>

            {flashcards.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No flashcards created yet. Click "Re-generate" to extract high-yield cards from your sources.
              </div>
            ) : (
              <div className="space-y-4">
                {/* Flippable Flashcard */}
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="min-h-[220px] rounded-2xl border border-white/15 bg-gradient-to-br from-[#181818] to-[#101010] p-6 flex flex-col justify-between cursor-pointer hover:border-primary/50 transition-all shadow-xl group relative"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span className="uppercase text-primary/80">
                      {isFlipped ? 'Answer & Explanation' : 'Question / Concept'}
                    </span>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full">
                      Click to flip 🔄
                    </span>
                  </div>

                  <div className="my-auto py-4 text-center">
                    <p className="text-sm sm:text-base font-medium text-[#E1E0CC] leading-relaxed">
                      {isFlipped
                        ? flashcards[currentCardIndex]?.back
                        : flashcards[currentCardIndex]?.front}
                    </p>
                    {!isFlipped && flashcards[currentCardIndex]?.hint && (
                      <p className="text-xs text-gray-400/80 mt-3 italic">
                        💡 Hint: {flashcards[currentCardIndex]?.hint}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-2 border-t border-white/5">
                    <span className="capitalize">
                      Difficulty: {flashcards[currentCardIndex]?.difficulty || 'Medium'}
                    </span>
                    <span className="text-primary group-hover:underline">Flip card &rarr;</span>
                  </div>
                </div>

                {/* Navigation & Mastery Controls */}
                <div className="flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    disabled={currentCardIndex === 0}
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentCardIndex((prev) => Math.max(0, prev - 1));
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const id = flashcards[currentCardIndex]?.id;
                      if (!id) return;
                      setKnownCardIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(id)) next.delete(id);
                        else next.add(id);
                        return next;
                      });
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      knownCardIds.has(flashcards[currentCardIndex]?.id)
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-white/10 hover:bg-white/20 text-gray-300'
                    }`}
                  >
                    {knownCardIds.has(flashcards[currentCardIndex]?.id) ? 'Mastered ✓' : 'Mark Mastered'}
                  </button>

                  <button
                    type="button"
                    disabled={currentCardIndex >= flashcards.length - 1}
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentCardIndex((prev) => Math.min(flashcards.length - 1, prev + 1));
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 disabled:opacity-30 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. PRACTICE QUIZ VIEW */}
        {activeTool === 'quiz' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
              <span className="font-mono uppercase text-gray-400">
                Practice Exam Simulation ({quiz.length} Questions)
              </span>
              {showQuizScore && (
                <span className="font-mono font-bold text-primary">
                  Score: {calculateQuizScore()} / {quiz.length} (
                  {Math.round((calculateQuizScore() / (quiz.length || 1)) * 100)}%)
                </span>
              )}
            </div>

            {quiz.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No quiz questions generated yet. Click "Re-generate" above to test your recall.
              </div>
            ) : (
              <div className="space-y-4">
                {quiz.map((q, qIdx) => {
                  const selected = quizAnswers[q.id];
                  const isAnswered = typeof selected === 'number';

                  return (
                    <div
                      key={q.id || qIdx}
                      className="rounded-2xl border border-white/10 bg-[#141414] p-4 space-y-3"
                    >
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-mono font-bold shrink-0">
                          {qIdx + 1}
                        </span>
                        <p className="text-xs sm:text-sm font-medium text-[#E1E0CC] leading-relaxed">
                          {q.question}
                        </p>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 pt-1 pl-7">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selected === optIdx;
                          const isCorrect = q.correctIndex === optIdx;

                          let stateClasses =
                            'border-white/10 bg-black/40 text-gray-300 hover:border-white/20 hover:bg-white/5';

                          if (isAnswered) {
                            if (isCorrect) {
                              stateClasses = 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200';
                            } else if (isOptionSelected && !isCorrect) {
                              stateClasses = 'border-red-500/50 bg-red-500/15 text-red-200';
                            }
                          } else if (isOptionSelected) {
                            stateClasses = 'border-primary bg-primary/20 text-primary';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                setShowQuizScore(true);
                              }}
                              className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between cursor-pointer ${stateClasses}`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-gray-500">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span>{opt}</span>
                              </div>
                              {isAnswered && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {isAnswered && isOptionSelected && !isCorrect && (
                                <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      {isAnswered && q.explanation && (
                        <div className="ml-7 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs text-primary/90 font-light leading-relaxed">
                          <strong className="font-semibold block mb-0.5">Solution & Concept:</strong>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Reset Quiz Button */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setShowQuizScore(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors cursor-pointer"
                  >
                    Reset Quiz Answers
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. EXAM FAQ VIEW */}
        {activeTool === 'faq' && (
          <div className="space-y-3">
            <div className="pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Frequently Asked Student Questions ({faq.length})
              </span>
            </div>

            {faq.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No FAQs generated yet. Click "Re-generate" above.
              </div>
            ) : (
              faq.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#141414] p-4 space-y-2 shadow-sm"
                >
                  <h3 className="text-xs sm:text-sm font-semibold text-[#E1E0CC] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>{item.question}</span>
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light pl-6">
                    {item.answer}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* 5. BRIEFING DOC VIEW */}
        {activeTool === 'briefing_doc' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Executive Synthesis & Notes
              </span>
              {briefingDoc && (
                <button
                  type="button"
                  onClick={() => handleCopyMarkdown(briefingDoc)}
                  className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#141414] p-5 shadow-sm">
              <div className="prose prose-invert prose-xs sm:prose-sm max-w-none text-gray-300 leading-relaxed font-light whitespace-pre-wrap">
                {briefingDoc || 'No briefing doc generated. Click "Re-generate" to synthesize your sources.'}
              </div>
            </div>
          </div>
        )}

        {/* 6. TIMELINE VIEW */}
        {activeTool === 'timeline' && (
          <div className="space-y-4">
            <div className="pb-2 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Chronological / Conceptual Milestones
              </span>
            </div>

            {timeline.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No timeline items extracted yet. Click "Re-generate" above.
              </div>
            ) : (
              <div className="relative pl-6 border-l-2 border-white/10 space-y-6 my-2">
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative group">
                    <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-primary border-2 border-black" />
                    <span className="text-[11px] font-mono text-primary font-bold block mb-1">
                      {item.dateOrPhase}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#E1E0CC] mb-1">
                      {item.event}
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-light">
                      {item.significance}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
