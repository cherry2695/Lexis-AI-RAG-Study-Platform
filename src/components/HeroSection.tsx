import { motion } from 'framer-motion';
import { ArrowRight, LogIn } from 'lucide-react';
import { Navbar } from './Navbar';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

interface HeroSectionProps {
  onJoinClick?: () => void;
  onLoginClick?: () => void;
}

export function HeroSection({ onJoinClick, onLoginClick }: HeroSectionProps) {
  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  const handleJoinLab = () => {
    if (onJoinClick) {
      onJoinClick();
    } else {
      const el = document.getElementById('features');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogin = () => {
    if (onLoginClick) {
      onLoginClick();
    } else {
      handleJoinLab();
    }
  };

  const headlineSegments = [
    {
      text: 'Turn Scattered Documents',
      className:
        'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#E1E0CC] leading-[1.06]',
    },
    {
      text: 'into Instant Answers',
      className:
        'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#E1E0CC] leading-[1.06]',
    },
  ];

  return (
    <section
      id="hero-section"
      className="relative h-screen w-full p-4 md:p-6 bg-black"
    >
      <div
        id="hero-inner-container"
        className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-black flex flex-col justify-between"
      >
        {/* Background Video */}
        <video
          id="hero-background-video"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Noise overlay */}
        <div
          id="hero-noise-overlay"
          aria-hidden="true"
          className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-[1]"
        />

        {/* Gradient overlay */}
        <div
          id="hero-gradient-overlay"
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none z-[2]"
        />

        {/* Top-Left Brand Logo (Aligned in exact same horizontal line as Navbar) */}
        <div
          id="hero-top-brand"
          className="absolute top-0 left-4 sm:left-6 md:left-8 lg:left-10 z-30 h-10 md:h-11 flex items-center select-none"
        >
          <a
            id="hero-brand-link"
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1 group cursor-pointer"
          >
            <span className="font-semibold text-sm sm:text-base md:text-lg text-[#E1E0CC] tracking-tight group-hover:text-primary transition-colors leading-none">
              Lexis AI
            </span>
            <span className="text-primary text-xs sm:text-sm font-bold leading-none select-none">
              *
            </span>
          </a>
        </div>

        {/* Hanging Centered Navbar */}
        <Navbar onLoginClick={onLoginClick} />

        {/* Hero Bottom Content - Left Aligned */}
        <div
          id="hero-bottom-content"
          className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-6 md:p-8 lg:p-12 text-left"
        >
          <div className="flex flex-col items-start text-left max-w-4xl space-y-3 sm:space-y-4 md:space-y-4">
            {/* Eyebrow Badge */}
            <motion.div
              id="hero-eyebrow-container"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: customEase,
              }}
              className="text-left"
            >
              <span
                id="hero-eyebrow-badge"
                className="inline-block text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-primary/25 px-3.5 py-1 rounded-full bg-primary/10 backdrop-blur-sm text-left shadow-sm"
              >
                WORKSPACE INTELLIGENCE
              </span>
            </motion.div>

            {/* Main Headline - 2 Distinct Lines */}
            <div className="w-full text-left max-w-3xl">
              <WordsPullUpMultiStyle
                segments={headlineSegments}
                separateLines={true}
                showAsterisk={true}
                lineClassName="flex flex-wrap justify-start items-center text-left w-full"
                containerClassName="flex flex-col items-start justify-start text-left w-full"
              />
            </div>

            {/* Sub-headline + CTA Buttons + Trust Footnote */}
            <div className="flex flex-col items-start text-left space-y-3.5 sm:space-y-4 max-w-2xl pt-0.5">
              <motion.p
                id="hero-subheadline"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.45,
                  ease: customEase,
                }}
                className="text-primary/80 text-xs sm:text-sm md:text-base leading-[1.4] text-left font-normal"
              >
                Lexis AI ingests your PDFs, docs, and notes to deliver precise, context-aware answers in seconds. No hallucinations, full citations, and total control over your workspace data.
              </motion.p>

              {/* Primary and Secondary CTA Buttons - Uniform Size */}
              <motion.div
                id="hero-cta-group"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  ease: customEase,
                }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
              >
                <button
                  id="hero-primary-cta"
                  type="button"
                  onClick={handleJoinLab}
                  className="group inline-flex items-center justify-between gap-3 bg-primary text-black font-medium text-sm sm:text-base pl-6 pr-2 sm:pr-2.5 h-12 rounded-full transition-all duration-300 shadow-lg cursor-pointer select-none min-w-[180px] sm:min-w-[195px] hover:bg-[#E1E0CC]"
                >
                  <span className="tracking-tight whitespace-nowrap">Get Early Access</span>
                  <div
                    id="hero-cta-arrow-circle"
                    className="bg-black text-[#E1E0CC] rounded-full w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>

                <button
                  id="hero-secondary-cta"
                  type="button"
                  onClick={handleLogin}
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 h-12 rounded-full border border-white/20 hover:border-primary/60 text-[#E1E0CC] hover:text-primary font-medium text-sm sm:text-base transition-all duration-300 bg-white/5 hover:bg-white/10 backdrop-blur-sm cursor-pointer select-none min-w-[140px] sm:min-w-[160px]"
                >
                  <span className="tracking-tight whitespace-nowrap">Login</span>
                  <LogIn className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </button>
              </motion.div>

              {/* Trust & Value Footnote */}
              <motion.div
                id="hero-trust-footnote"
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.75,
                  ease: customEase,
                }}
                className="pt-1 text-[11px] sm:text-xs text-primary/60 font-mono tracking-wide flex flex-wrap items-center gap-2"
              >
                <span>Supports PDF, TXT, &amp; DOCX</span>
                <span className="text-primary/30">•</span>
                <span>Zero Data Hallucination</span>
                <span className="text-primary/30">•</span>
                <span>FastAPI &amp; Streamlit Powered</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
