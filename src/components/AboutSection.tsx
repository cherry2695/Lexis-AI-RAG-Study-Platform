import { motion } from 'framer-motion';
import { ShieldCheck, FileStack, Sparkles } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { ScrollRevealParagraph } from './ScrollRevealText';

export function AboutSection() {
  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  const headingSegments = [
    {
      text: 'Intelligent Workspace Knowledge,',
      className: 'font-normal text-[#E1E0CC]',
    },
    {
      text: 'Built for Absolute Precision.',
      className: 'italic font-serif text-[#E1E0CC]',
    },
  ];

  const bodyText =
    'Lexis AI was built to solve a fundamental problem in modern work: critical knowledge is locked away inside hundreds of PDFs, text files, and documentation. Traditional search tools only match keywords, leaving you to sift through endless pages. Lexis AI bridges that gap using retrieval-augmented generation (RAG) to transform static documents into an interactive, conversational knowledge engine.';

  const coreCapabilities = [
    {
      icon: ShieldCheck,
      title: 'Context-Bound Accuracy',
      description:
        'Engineered with zero-hallucination guardrails, Lexis AI synthesizes answers exclusively from your uploaded documents—providing strict, traceable source context for every response.',
    },
    {
      icon: FileStack,
      title: 'Full-Stack Document Processing',
      description:
        'Effortlessly ingests PDF, DOCX, and TXT files through an optimized pipeline that handles extraction, chunking, and high-dimensional vector embeddings automatically.',
    },
    {
      icon: Sparkles,
      title: 'Smart Note Synthesis',
      description:
        'Beyond answering queries, Lexis AI distills long-form reports and technical documentation into structured summaries, key takeaways, and actionable insights.',
    },
  ];

  return (
    <section
      id="about"
      className="bg-black py-16 sm:py-20 md:py-28 lg:py-36 px-4 sm:px-6 w-full flex justify-center items-center"
    >
      <div
        id="about-inner-card"
        className="w-full max-w-6xl bg-[#101010] rounded-2xl md:rounded-[2.5rem] p-6 sm:p-10 md:p-14 lg:p-20 text-center border border-white/[0.06] shadow-2xl relative overflow-hidden"
      >
        {/* Subtle decorative radial background glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/[0.04] rounded-full blur-3xl pointer-events-none"
        />

        {/* Top Tag Label */}
        <div id="about-tag-container" className="mb-6 md:mb-8">
          <span
            id="about-tag-badge"
            className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-primary/20 px-3.5 py-1 rounded-full inline-block bg-primary/10 backdrop-blur-sm"
          >
            About Lexis AI
          </span>
        </div>

        {/* Main Heading with Multi-Style Words Pull Up */}
        <div
          id="about-heading-container"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto leading-[1.05] tracking-tight mb-8 sm:mb-10 md:mb-12"
        >
          <WordsPullUpMultiStyle
            segments={headingSegments}
            containerClassName="inline-flex flex-wrap justify-center items-baseline"
          />
        </div>

        {/* Scroll-Linked Character Opacity Paragraph */}
        <div
          id="about-body-text-container"
          className="max-w-3xl mx-auto mb-14 sm:mb-18 md:mb-20"
        >
          <ScrollRevealParagraph
            text={bodyText}
            className="text-xs sm:text-sm md:text-base lg:text-lg font-light leading-relaxed tracking-wide text-center"
          />
        </div>

        {/* Core Capabilities */}
        <div id="about-core-capabilities-section" className="text-left">
          <div className="text-center mb-8 sm:mb-10">
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-primary/70">
              Core Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {coreCapabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  id={`about-capability-${idx}`}
                  initial={{ y: 25, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: customEase }}
                  className="bg-[#161616] border border-white/[0.06] rounded-xl sm:rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-primary/30 transition-all duration-300 group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 text-primary group-hover:scale-105 group-hover:bg-primary group-hover:text-black transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-medium text-[#E1E0CC] mb-2.5 tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-primary/70 leading-relaxed font-normal">
                      {cap.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
