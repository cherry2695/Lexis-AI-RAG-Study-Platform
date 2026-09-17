import { motion } from 'framer-motion';

export function VideoShowcaseSection() {
  const videoUrl =
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="video-showcase-section"
      className="relative h-screen min-h-[650px] md:min-h-[800px] w-full p-4 md:p-6 bg-black"
    >
      <motion.div
        id="video-showcase-inner-container"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: customEase }}
        className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-black flex flex-col justify-between shadow-2xl"
      >
        {/* Background Showcase Video - Object Cover Matching Hero Section */}
        <video
          id="showcase-video-player"
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Noise overlay */}
        <div
          id="showcase-noise-overlay"
          aria-hidden="true"
          className="noise-overlay absolute inset-0 opacity-[0.6] mix-blend-overlay pointer-events-none z-[1]"
        />

        {/* Gradient overlay with central legibility treatment */}
        <div
          id="showcase-gradient-overlay"
          aria-hidden="true"
          className="absolute inset-0 bg-black/35 pointer-events-none z-[2]"
        />

        {/* Overlay Content Centered in the Middle of Video */}
        <div
          id="video-showcase-content"
          className="relative z-20 h-full w-full flex items-center justify-center p-6 sm:p-10 md:p-14 lg:p-20 text-center"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-4 sm:space-y-6">
            <motion.h2
              id="video-showcase-heading"
              initial={{ y: 25, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, delay: 0.15, ease: customEase }}
              style={{ fontFamily: "'Instrument Serif', serif" }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal tracking-tight text-[#E1E0CC] leading-[1.04] text-center max-w-3xl drop-shadow-md"
            >
              Where dreams rise through the silence.
            </motion.h2>

            <motion.p
              id="video-showcase-subtext"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, delay: 0.3, ease: customEase }}
              className="text-primary/90 text-xs sm:text-sm md:text-base lg:text-lg font-normal leading-relaxed max-w-2xl text-center drop-shadow-sm"
            >
              We're designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build digital spaces for sharp focus and inspired work.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
