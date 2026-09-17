import { motion, useInView } from 'framer-motion';
import {
  FileUp,
  Cpu,
  BookOpenCheck,
  LayoutTemplate,
  Check,
  ArrowRight,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

export function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [activeFeature, setActiveFeature] = useState<{
    title: string;
    description: string;
    number: string;
    details: { name: string; desc: string }[];
  } | null>(null);

  const headerSegments = [
    {
      text: 'Key Features & Capabilities.',
      className:
        'text-[#E1E0CC] font-normal text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight',
    },
    {
      text: 'Precision RAG pipelines, instant extraction, and zero hallucinations.',
      className:
        'text-primary/70 font-normal text-sm sm:text-base md:text-lg lg:text-xl mt-2',
    },
  ];

  const features = [
    {
      id: 'feature-ingestion',
      number: '01',
      icon: FileUp,
      title: 'Document Ingestion & Extraction',
      description:
        'Turn messy document silos into structured, search-ready embeddings.',
      items: [
        {
          name: 'Multi-Format Support',
          desc: 'Drag and drop PDFs, TXT files, and DOCX documents directly into your workspace.',
        },
        {
          name: 'Smart Parsing',
          desc: 'Automated text extraction that cleans and formats document data for accurate vector indexing.',
        },
      ],
    },
    {
      id: 'feature-rag',
      number: '02',
      icon: Cpu,
      title: 'Precision RAG Engine',
      description:
        'Context-bound answers with complete source citations and zero hallucination risk.',
      items: [
        {
          name: 'Zero-Hallucination Guardrails',
          desc: "Answers are strictly generated from your uploaded context—if it isn't in your files, Lexis AI explicitly tells you.",
        },
        {
          name: 'Configurable Chunking & Overlap',
          desc: 'Fine-tune chunk sizes and overlap ratios to optimize retrieval relevance for complex papers.',
        },
        {
          name: 'Top-K Vector Search',
          desc: 'High-dimensional embeddings and persistent storage to pinpoint exact passages instantly.',
        },
      ],
    },
    {
      id: 'feature-summaries',
      number: '03',
      icon: BookOpenCheck,
      title: 'Smart Notes & Summaries',
      description:
        'Transform long documentation into executive takeaways and live dialogue.',
      items: [
        {
          name: 'Instant Summarization',
          desc: 'Automatically extract executive summaries, core takeaways, and action items from multi-page files.',
        },
        {
          name: 'Interactive Querying',
          desc: 'Chat with single documents or across your entire document repository in real time.',
        },
      ],
    },
    {
      id: 'feature-architecture',
      number: '04',
      icon: LayoutTemplate,
      title: 'Developer & UI Architecture',
      description:
        'Engineered with modern frameworks for lightweight, high-speed execution.',
      items: [
        {
          name: 'High-Performance Stack',
          desc: 'Powered by a FastAPI backend for rapid processing and a Streamlit frontend for a clean interface.',
        },
        {
          name: 'Customizable Aesthetics',
          desc: 'Designed with a modern flat UI, custom dark theme palettes, and clear visual hierarchy.',
        },
      ],
    },
  ];

  return (
    <section
      id="features"
      className="min-h-screen bg-black relative py-16 sm:py-20 md:py-28 lg:py-32 px-4 sm:px-6 overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header with WordsPullUpMultiStyle */}
        <div
          id="features-header-container"
          className="text-center mb-12 sm:mb-16 md:mb-20 max-w-4xl mx-auto px-2"
        >
          <div className="mb-4">
            <span
              id="features-tag-badge"
              className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-primary/20 px-3.5 py-1 rounded-full inline-block bg-primary/10 backdrop-blur-sm"
            >
              Key Features
            </span>
          </div>
          <WordsPullUpMultiStyle
            segments={headerSegments}
            separateLines={true}
            containerClassName="flex flex-col items-center justify-center"
            lineClassName="flex flex-wrap justify-center items-center text-center w-full"
          />
        </div>

        {/* 4-column card grid */}
        <div
          ref={containerRef}
          id="features-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {features.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 25 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }
                }
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <div
                  id={`${card.id}-inner`}
                  className="h-full bg-[#141414] rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-white/[0.06] transition-all duration-300 hover:border-primary/40 hover:bg-[#181818] group shadow-xl"
                >
                  <div>
                    {/* Top Icon and Index Badge */}
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        id={`${card.id}-number`}
                        className="text-primary/60 text-xs font-mono tracking-widest border border-white/5 bg-white/[0.02] px-2.5 py-1 rounded-full"
                      >
                        {card.number}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      id={`${card.id}-title`}
                      className="text-[#E1E0CC] text-lg sm:text-xl font-medium tracking-tight mb-4 border-b border-white/[0.06] pb-3"
                    >
                      {card.title}
                    </h3>

                    {/* Feature items */}
                    <div className="space-y-3.5 m-0 p-0">
                      {card.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[#E1E0CC] font-medium block mb-0.5 leading-snug">
                              {item.name}
                            </span>
                            <span className="text-primary/70 font-light leading-relaxed block text-xs">
                              {item.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explore details link */}
                  <div className="pt-6 sm:pt-8 border-t border-white/[0.06] mt-6">
                    <button
                      id={`${card.id}-details-btn`}
                      type="button"
                      onClick={() =>
                        setActiveFeature({
                          title: card.title,
                          description: card.description,
                          number: card.number,
                          details: card.items,
                        })
                      }
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#E1E0CC] hover:text-primary transition-colors cursor-pointer group/link w-full justify-between"
                    >
                      <span>Explore feature</span>
                      <ArrowRight className="w-4 h-4 transform -rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 text-primary" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Modal for "Explore feature" */}
      {activeFeature && (
        <div
          id="feature-modal-backdrop"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveFeature(null)}
        >
          <div
            id="feature-modal-card"
            className="bg-[#121212] border border-white/15 p-6 sm:p-8 rounded-3xl max-w-lg w-full shadow-2xl relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2.5">
                <span className="text-primary text-xs font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 rounded-md">
                  {activeFeature.number}
                </span>
                <h4 className="text-xl font-medium text-[#E1E0CC] tracking-tight">
                  {activeFeature.title}
                </h4>
              </div>
              <button
                id="feature-modal-close-btn"
                onClick={() => setActiveFeature(null)}
                className="text-gray-400 hover:text-primary p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-primary/75 text-sm leading-relaxed mb-6 font-light">
              {activeFeature.description}
            </p>

            <div className="space-y-4 mb-6 bg-[#181818] p-4 rounded-2xl border border-white/5">
              {activeFeature.details.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-[#E1E0CC]">
                      {item.name}
                    </h5>
                    <p className="text-xs text-primary/70 leading-relaxed font-light mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              id="feature-modal-confirm-btn"
              onClick={() => setActiveFeature(null)}
              className="w-full py-3 bg-primary text-black font-medium text-sm rounded-full cursor-pointer hover:bg-[#E1E0CC] transition-colors"
            >
              Close overview
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
