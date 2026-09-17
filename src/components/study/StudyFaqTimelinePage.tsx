import { useState } from 'react';
import {
  HelpCircle,
  Clock,
  FileText,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Check,
  Copy,
  BookOpen,
  Calendar,
} from 'lucide-react';

interface StudyFaqTimelinePageProps {
  notebookTitle: string;
  faq?: { question: string; answer: string }[];
  timeline?: { dateOrPhase: string; event: string; significance: string }[];
  briefingDoc?: string;
  onGenerateFaq: () => void;
  onGenerateTimeline: () => void;
  isGenerating?: boolean;
}

export function StudyFaqTimelinePage({
  notebookTitle,
  faq = [],
  timeline = [],
  briefingDoc = '',
  onGenerateFaq,
  onGenerateTimeline,
  isGenerating = false,
}: StudyFaqTimelinePageProps) {
  const [activeTab, setActiveTab] = useState<'faq' | 'timeline' | 'briefing'>('faq');
  const [openFaqIndices, setOpenFaqIndices] = useState<Set<number>>(new Set([0, 1]));
  const [copied, setCopied] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const handleCopyBriefing = () => {
    navigator.clipboard.writeText(briefingDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="study-faq-timeline-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <HelpCircle className="w-3 h-3 text-primary" /> Exam Prep Intelligence
            </span>
            <span className="text-xs font-mono text-neutral-400">FAQs, Timelines & Executive Briefings</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Curated FAQs & Architecture Milestones
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Browse high-frequency test questions, chronological evolution of concepts, and executive briefing summaries.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('faq')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'faq'
                ? 'bg-primary text-black font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Exam FAQs ({faq.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('timeline')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'timeline'
                ? 'bg-primary text-black font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Timeline ({timeline.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('briefing')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'briefing'
                ? 'bg-primary text-black font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Briefing Doc
          </button>
        </div>
      </div>

      {/* TAB 1: FAQS */}
      {activeTab === 'faq' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <span className="text-xs font-mono text-gray-400">
              Frequently asked theoretical questions & past exam problems
            </span>
            <button
              type="button"
              onClick={onGenerateFaq}
              disabled={isGenerating}
              className="text-xs font-mono text-primary hover:underline cursor-pointer disabled:opacity-50"
            >
              + Regenerate FAQs
            </button>
          </div>

          {faq.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
              <HelpCircle className="w-10 h-10 text-primary mx-auto opacity-80" />
              <h3 className="text-base font-semibold text-[#E1E0CC]">No FAQs Generated</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Generate high-probability exam questions and detailed answers based on your course documents.
              </p>
              <button
                type="button"
                onClick={onGenerateFaq}
                className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
              >
                Generate FAQs
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {faq.map((item, idx) => {
                const isOpen = openFaqIndices.has(idx);

                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#121212] overflow-hidden transition-all shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-mono font-bold text-xs shrink-0">
                          Q{idx + 1}
                        </span>
                        <span className="font-semibold text-sm text-[#E1E0CC]">
                          {item.question}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 font-light leading-relaxed border-t border-white/5 bg-black/30">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2">
            <span className="text-xs font-mono text-gray-400">
              Chronological evolution of architectures, theorems & milestones
            </span>
            <button
              type="button"
              onClick={onGenerateTimeline}
              disabled={isGenerating}
              className="text-xs font-mono text-primary hover:underline cursor-pointer disabled:opacity-50"
            >
              + Regenerate Timeline
            </button>
          </div>

          {timeline.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
              <Clock className="w-10 h-10 text-primary mx-auto opacity-80" />
              <h3 className="text-base font-semibold text-[#E1E0CC]">No Timeline Generated</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Synthesize chronological milestones and breakthrough moments from your uploaded readings.
              </p>
              <button
                type="button"
                onClick={onGenerateTimeline}
                className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
              >
                Generate Timeline
              </button>
            </div>
          ) : (
            <div className="space-y-4 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-white/10">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative flex items-start gap-5 pl-2 group">
                  <div className="w-7 h-7 rounded-full bg-primary border-4 border-black text-black flex items-center justify-center font-bold text-[10px] shrink-0 z-10">
                    {idx + 1}
                  </div>

                  <div className="flex-1 rounded-2xl border border-white/10 bg-[#121212] p-5 space-y-2 shadow-lg hover:border-white/20 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-primary">
                        {item.dateOrPhase}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#E1E0CC]">
                      {item.event}
                    </h3>
                    <p className="text-xs text-gray-300 font-light leading-relaxed">
                      {item.significance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BRIEFING DOC */}
      {activeTab === 'briefing' && (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h2 className="text-base font-semibold text-[#E1E0CC]">
                Executive Briefing Document
              </h2>
              <span className="text-xs font-mono text-gray-500">
                Synthesized summary for fast review
              </span>
            </div>

            {briefingDoc && (
              <button
                type="button"
                onClick={handleCopyBriefing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Doc'}</span>
              </button>
            )}
          </div>

          {briefingDoc ? (
            <div className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed whitespace-pre-wrap font-sans">
              {briefingDoc}
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-gray-400">
              No briefing document generated yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
