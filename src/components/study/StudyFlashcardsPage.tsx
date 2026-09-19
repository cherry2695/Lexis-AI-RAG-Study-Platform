import { useState, useEffect } from 'react';
import {
  Layers,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Shuffle,
  RefreshCw,
  Sparkles,
  Award,
  BookOpen,
  LayoutGrid,
  Maximize2,
} from 'lucide-react';
import type { FlashcardItem } from '../../types/study';

interface StudyFlashcardsPageProps {
  notebookTitle: string;
  flashcards?: FlashcardItem[];
  onGenerateFlashcards: () => void;
  isGenerating?: boolean;
}

export function StudyFlashcardsPage({
  notebookTitle,
  flashcards = [],
  onGenerateFlashcards,
  isGenerating = false,
}: StudyFlashcardsPageProps) {
  const [deck, setDeck] = useState<FlashcardItem[]>(flashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');

  useEffect(() => {
    setDeck(flashcards);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [flashcards]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'single' || deck.length === 0) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, deck.length, viewMode]);

  const currentCard = deck[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1 < deck.length ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 >= 0 ? prev - 1 : deck.length - 1));
  };

  const toggleMastered = (id: string, isMastered: boolean) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (isMastered) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
    handleNext();
  };

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleResetProgress = () => {
    setMasteredIds(new Set());
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const progressPercent = deck.length > 0 ? Math.round((masteredIds.size / deck.length) * 100) : 0;

  return (
    <div id="study-flashcards-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-primary" /> Flippable Flashcards
            </span>
            <span className="text-xs font-mono text-neutral-400">
              {deck.length} cards • {masteredIds.size} mastered ({progressPercent}%)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Active Recall Flashcard Deck
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Test yourself on core formulas, architectural parameters, and exam definitions. Click card or press Spacebar to flip.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Mode toggle */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-primary text-black font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Card study mode"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-primary text-black font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Grid overview mode"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onGenerateFlashcards}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Cards'}</span>
          </button>
        </div>
      </div>

      {deck.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
          <Layers className="w-10 h-10 text-primary mx-auto opacity-80" />
          <h3 className="text-base font-semibold text-[#E1E0CC]">No Flashcards Found</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Generate customized front-and-back flashcards synthesized automatically from your course syllabus and lecture readings.
          </p>
          <button
            type="button"
            onClick={onGenerateFlashcards}
            className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
          >
            Generate Flashcard Deck
          </button>
        </div>
      ) : viewMode === 'single' ? (
        /* SINGLE CARD INTERACTIVE FLIP VIEW */
        <div className="space-y-6">
          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400">
              <span>
                Card <strong className="text-white">{currentIndex + 1}</strong> of {deck.length}
              </span>
              <span className="text-primary font-medium">
                {masteredIds.size} / {deck.length} Mastered
              </span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
                className="h-full bg-primary transition-all duration-300 rounded-full"
              />
            </div>
          </div>

          {/* FLIP CARD HERO CONTAINER */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[340px] sm:min-h-[380px] rounded-3xl border border-white/15 bg-gradient-to-b from-[#161616] to-[#0d0d0d] p-8 sm:p-12 flex flex-col justify-between cursor-pointer hover:border-primary/50 transition-all shadow-2xl relative select-none group"
          >
            {/* Top Indicator */}
            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider ${
                  isFlipped
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-primary/20 text-primary border border-primary/30'
                }`}
              >
                {isFlipped ? 'Answer & Explanation (Back)' : 'Question / Prompt (Front)'}
              </span>

              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 group-hover:text-primary transition-colors">
                <RotateCw className="w-3.5 h-3.5" />
                <span>Click or Spacebar to flip</span>
              </div>
            </div>

            {/* Middle Content */}
            <div className="my-8 text-center px-4 sm:px-12">
              <p className="text-lg sm:text-2xl font-serif text-[#E1E0CC] leading-relaxed">
                {isFlipped ? currentCard?.back : currentCard?.front}
              </p>
            </div>

            {/* Bottom Status / Category */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-gray-500">
              <span>Difficulty: Medium • Exam High-Yield</span>
              {masteredIds.has(currentCard?.id || '') && (
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              )}
            </div>
          </div>

          {/* ACTION BUTTONS & NAVIGATION */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            {/* Left Deck Options */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Middle Mastery Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (currentCard) toggleMastered(currentCard.id, false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-semibold text-red-400 transition-colors cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                <span>Review Later</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (currentCard) toggleMastered(currentCard.id, true);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-semibold text-emerald-400 transition-colors cursor-pointer shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Got It (Mastered)</span>
              </button>
            </div>

            {/* Right Card Steppers */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                title="Previous Card (Left Arrow)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                title="Next Card (Right Arrow)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ALL CARDS GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deck.map((card, idx) => (
            <div
              key={card.id}
              className="rounded-2xl border border-white/10 bg-[#121212] p-5 space-y-4 hover:border-white/20 transition-all shadow-md flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>Card #{idx + 1}</span>
                  {masteredIds.has(card.id) ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Mastered
                    </span>
                  ) : (
                    <span className="text-amber-400">Needs Practice</span>
                  )}
                </div>
                <div className="font-semibold text-sm text-[#E1E0CC]">
                  {card.front}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-xs text-gray-300 font-light leading-relaxed">
                <span className="text-[10px] font-mono text-primary uppercase block mb-1">Answer:</span>
                {card.back}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
