import { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  Award,
  AlertTriangle,
  Lightbulb,
  FileDown,
  Tag,
} from 'lucide-react';
import type { StudyGuideSection } from '../../types/study';

interface StudyGuidePageProps {
  notebookTitle: string;
  studyGuide?: StudyGuideSection[];
  onGenerateGuide: () => void;
  isGenerating?: boolean;
}

export function StudyGuidePage({
  notebookTitle,
  studyGuide = [],
  onGenerateGuide,
  isGenerating = false,
}: StudyGuidePageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = () => {
    let md = `# Study Guide: ${notebookTitle}\n\n`;
    studyGuide.forEach((sec, idx) => {
      md += `## ${idx + 1}. ${sec.title}\n\n`;
      md += `${sec.summary}\n\n`;
      if (sec.keyConcepts && sec.keyConcepts.length > 0) {
        md += `**Key Concepts:** ${sec.keyConcepts.join(', ')}\n\n`;
      }
      if (sec.examTips && sec.examTips.length > 0) {
        md += `**Exam Traps & Tips:**\n`;
        sec.examTips.forEach((tip) => {
          md += `- ${tip}\n`;
        });
        md += `\n`;
      }
    });

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="study-guide-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <BookOpen className="w-3 h-3 text-primary" /> High-Yield Study Guide
            </span>
            <span className="text-xs font-mono text-neutral-400">{studyGuide.length} sections compiled</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Comprehensive Exam Study Guide
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Structured summaries, mathematical definitions, core mechanisms, and high-frequency exam traps synthesized directly from your course readings.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            disabled={studyGuide.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied MD' : 'Copy Guide'}</span>
          </button>

          <button
            type="button"
            onClick={onGenerateGuide}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing...' : 'Regenerate Guide'}</span>
          </button>
        </div>
      </div>

      {/* Guide Content Sections */}
      {studyGuide.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-primary mx-auto opacity-80" />
          <h3 className="text-base font-semibold text-[#E1E0CC]">No Study Guide Generated Yet</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Click "Regenerate Guide" above to synthesize an in-depth chapter breakdown with key concepts and exam traps from your active study sources.
          </p>
          <button
            type="button"
            onClick={onGenerateGuide}
            className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer"
          >
            Generate Study Guide
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {studyGuide.map((section, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-5 shadow-xl hover:border-white/20 transition-all"
            >
              {/* Section Header */}
              <div className="flex items-start gap-4 pb-4 border-b border-white/10">
                <span className="w-9 h-9 rounded-2xl bg-primary/20 border border-primary/40 text-primary flex items-center justify-center font-mono font-bold text-sm shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#E1E0CC]">
                    {section.title}
                  </h2>
                  <span className="text-[11px] font-mono text-gray-500">
                    Core Architectural & Theoretical Foundation
                  </span>
                </div>
              </div>

              {/* Main Summary Body */}
              <div className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light whitespace-pre-wrap">
                {section.summary}
              </div>

              {/* Key Concept Chips */}
              {section.keyConcepts && section.keyConcepts.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono uppercase text-gray-400 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-primary" />
                    <span>High-Yield Concepts & Formulas:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.keyConcepts.map((concept, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-3 py-1 rounded-xl bg-white/5 border border-white/15 text-xs text-[#E1E0CC] font-mono hover:border-primary/40 transition-colors"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Exam Trap / Pro Tip Callout Box */}
              {section.examTips && section.examTips.length > 0 && (
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-2 mt-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Exam Trap / Professor Grading Checklist</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-amber-200/90 leading-relaxed list-disc list-inside font-light">
                    {section.examTips.map((tip, tIdx) => (
                      <li key={tIdx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
