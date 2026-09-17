import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  containerClassName?: string;
  lineClassName?: string;
  delayOffset?: number;
  separateLines?: boolean;
  showAsterisk?: boolean;
}

export function WordsPullUpMultiStyle({
  segments,
  containerClassName = 'inline-flex flex-wrap justify-center',
  lineClassName = 'flex flex-wrap justify-start items-center text-left w-full',
  delayOffset = 0,
  separateLines = false,
  showAsterisk = false,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  let runningWordIndex = 0;

  // Calculate total words for asterisk on the last word
  const totalWords = segments.reduce(
    (acc, seg) => acc + seg.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );

  if (separateLines) {
    return (
      <div
        ref={ref}
        id="words-pull-up-multi-style-container"
        className={containerClassName}
      >
        {segments.map((seg, segIdx) => {
          const words = seg.text.trim().split(/\s+/).filter(Boolean);
          const startIndex = runningWordIndex;
          runningWordIndex += words.length;

          return (
            <div
              key={`segment-line-${segIdx}`}
              className={lineClassName}
            >
              {words.map((w, wIdx) => {
                const globalIndex = startIndex + wIdx;
                const isLastWord = globalIndex === totalWords - 1;
                return (
                  <span
                    key={`word-${globalIndex}-${w}`}
                    className="inline-block overflow-hidden mr-[0.28em] last:mr-0 my-[0.05em]"
                  >
                    <motion.span
                      className={`inline-block ${seg.className || ''}`}
                      initial={{ y: 20, opacity: 0 }}
                      animate={
                        isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }
                      }
                      transition={{
                        duration: 0.8,
                        delay: delayOffset + globalIndex * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {w}
                      {showAsterisk && isLastWord && (
                        <span className="relative inline-block select-none">
                          <span
                            className="absolute top-[0.65em] -right-[0.35em] text-[0.4em] font-normal leading-none pointer-events-none"
                            style={{ color: '#E1E0CC' }}
                          >
                            *
                          </span>
                        </span>
                      )}
                    </motion.span>
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  }

  // Flatten words for inline natural wrap (e.g. About Section)
  const wordTokens: { word: string; className: string; globalIndex: number }[] =
    [];

  segments.forEach((seg) => {
    const rawWords = seg.text.trim().split(/\s+/);
    rawWords.forEach((w) => {
      if (w.length > 0) {
        wordTokens.push({
          word: w,
          className: seg.className || '',
          globalIndex: runningWordIndex++,
        });
      }
    });
  });

  return (
    <div
      ref={ref}
      id="words-pull-up-multi-style-container"
      className={containerClassName}
    >
      {wordTokens.map((item) => (
        <span
          key={`word-${item.globalIndex}-${item.word}`}
          className="inline-block overflow-hidden mr-[0.28em] last:mr-0 my-[0.05em]"
        >
          <motion.span
            className={`inline-block ${item.className}`}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.8,
              delay: delayOffset + item.globalIndex * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </div>
  );
}
