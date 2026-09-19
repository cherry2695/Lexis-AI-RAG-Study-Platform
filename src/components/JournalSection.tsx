import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, Tag, X, Sparkles } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

interface Article {
  id: string;
  title: string;
  tag: string;
  readTime: string;
  summary: string;
  content: string[];
}

export function JournalSection() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  const headerSegments = [
    {
      text: 'Latest Insights & Engineering Updates.',
      className:
        'text-[#E1E0CC] font-normal text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight',
    },
    {
      text: 'Explore the latest articles on RAG architecture, document intelligence, and AI workspace productivity.',
      className:
        'text-primary/70 font-normal text-sm sm:text-base md:text-lg lg:text-xl mt-2',
    },
  ];

  const articles: Article[] = [
    {
      id: 'article-rag-architecture',
      title: 'Understanding RAG: How Retrieval Prevents AI Hallucinations',
      tag: 'Architecture',
      readTime: '5 min read',
      summary:
        'Learn how pairing vector databases with strict context retrieval ensures your AI outputs 100% grounded facts instead of guessed answers.',
      content: [
        'Retrieval-Augmented Generation (RAG) bridges the critical trust divide in enterprise AI. Rather than relying solely on parametric memory stored in weights during pretraining, a RAG pipeline dynamically fetches relevant chunks from your authenticated file store before synthesizing a response.',
        'At Lexis AI, our pipeline enforces strict zero-hallucination guardrails: if an answer is not corroborated by the retrieved document chunks, the system explicitly indicates missing context rather than extrapolating or guessing.',
        'By attaching exact page citations and paragraph-level source attribution to each response, enterprise operators can audit every claim with complete confidence.',
      ],
    },
    {
      id: 'article-vector-chunking',
      title: 'Optimizing Vector Chunking for Complex Technical PDFs',
      tag: 'Engineering',
      readTime: '8 min read',
      summary:
        'A deep dive into tuning chunk sizes, overlap parameters, and Top-K retrieval ratios to maximize answer accuracy across large doc sets.',
      content: [
        'Naïve text splitting frequently breaks tables, code snippets, and structured headers across arbitrary token boundaries, degrading retrieval recall.',
        'We examine dynamic recursive chunking techniques that preserve syntactic hierarchy, alongside tuned sliding window overlap (15-20%) to maintain cross-boundary semantic coherence.',
        'Furthermore, benchmarking shows that pairing hybrid sparse-dense indices with Top-K re-ranking improves grounded extraction precision on 500+ page technical manuals by over 42%.',
      ],
    },
    {
      id: 'article-fastapi-streamlit',
      title: 'Building a Full-Stack AI App with FastAPI and Streamlit',
      tag: 'Development',
      readTime: '6 min read',
      summary:
        'A step-by-step walkthrough on structuring a clean, high-performance RAG pipeline backend paired with a minimalist dark-mode frontend UI.',
      content: [
        'Modern AI tooling thrives on agile separation of concerns: an asynchronous FastAPI backend handles heavy file parsing, embedding generation, and vector database queries.',
        'Meanwhile, a tailored frontend provides an intuitive conversational canvas with real-time streaming tokens, file upload dropzones, and document preview panes.',
        'This architectural pattern guarantees low latency, high developer velocity, and modular maintainability as your document intelligence infrastructure scales.',
      ],
    },
  ];

  return (
    <section
      id="journal"
      className="min-h-screen bg-black relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 flex flex-col justify-center border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header with WordsPullUpMultiStyle matching Features Section */}
        <div
          id="journal-header"
          className="text-center mb-12 sm:mb-16 md:mb-20 max-w-4xl mx-auto px-2"
        >
          <div className="mb-4">
            <span
              id="journal-badge"
              className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-primary/20 px-3.5 py-1 rounded-full inline-block bg-primary/10 backdrop-blur-sm"
            >
              Journal & Blog
            </span>
          </div>

          <WordsPullUpMultiStyle
            segments={headerSegments}
            separateLines={true}
            containerClassName="flex flex-col items-center justify-center"
            lineClassName="flex flex-wrap justify-center items-center text-center w-full"
          />
        </div>

        {/* Featured Articles Grid */}
        <div
          id="journal-articles-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              id={article.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.7,
                delay: idx * 0.12,
                ease: customEase,
              }}
              className="h-full"
            >
              <div
                id={`${article.id}-card`}
                className="h-full bg-[#141414] rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/[0.06] hover:border-primary/40 hover:bg-[#181818] transition-all duration-300 group shadow-xl"
              >
                <div>
                  {/* Meta Tags: Category & Read Time */}
                  <div className="flex items-center justify-between text-xs text-primary/70 mb-5 pb-3 border-b border-white/[0.05]">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                      <Tag className="w-3 h-3" />
                      {article.tag}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-400 text-xs font-mono">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Article Title */}
                  <h3
                    id={`${article.id}-heading`}
                    className="text-lg sm:text-xl text-[#E1E0CC] font-medium tracking-tight leading-snug mb-3 group-hover:text-primary transition-colors"
                  >
                    {article.title}
                  </h3>

                  {/* Article Summary */}
                  <p
                    id={`${article.id}-summary`}
                    className="text-primary/70 text-xs sm:text-sm font-light leading-relaxed mb-6"
                  >
                    {article.summary}
                  </p>
                </div>

                {/* Read Full Article Button */}
                <div className="pt-5 border-t border-white/[0.06] mt-auto">
                  <button
                    id={`${article.id}-read-btn`}
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-medium text-[#E1E0CC] hover:text-primary transition-colors cursor-pointer group/btn"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      Read article
                    </span>
                    <ArrowRight className="w-4 h-4 transform -rotate-45 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 text-primary" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div
          id="article-modal-backdrop"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            id="article-modal-content"
            className="bg-[#121212] border border-white/15 p-6 sm:p-10 rounded-3xl max-w-2xl w-full shadow-2xl relative text-left max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="article-modal-close-btn"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-primary p-1.5 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 text-xs text-primary/70 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary border border-primary/20 bg-primary/10 px-2.5 py-0.5 rounded-full">
                {selectedArticle.tag}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3" />
                {selectedArticle.readTime}
              </span>
            </div>

            <h3
              className="text-2xl sm:text-3xl text-[#E1E0CC] font-medium tracking-tight leading-tight mb-6"
            >
              {selectedArticle.title}
            </h3>

            {/* Article Content */}
            <div className="space-y-4 text-primary/80 text-sm sm:text-base font-light leading-relaxed mb-8 border-y border-white/[0.08] py-6">
              {selectedArticle.content.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Published by Lexis AI Engineering</span>
              </div>
              <button
                id="article-modal-dismiss-btn"
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="w-full sm:w-auto px-6 py-2.5 bg-primary text-black font-medium text-xs rounded-full hover:bg-[#E1E0CC] transition-colors cursor-pointer"
              >
                Close article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
