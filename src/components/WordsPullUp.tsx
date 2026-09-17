import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface WordsPullUpProps {
  text: string;
  className?: string;
  wordClassName?: string;
  showAsterisk?: boolean;
  delayOffset?: number;
}

export function WordsPullUp({
  text,
  className = '',
  wordClassName = '',
  showAsterisk = false,
  delayOffset = 0,
}: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const words = text.split(' ');

  return (
    <div
      ref={ref}
      id="words-pull-up-container"
      className={`inline-flex flex-wrap items-baseline ${className}`}
    >
      {words.map((word, index) => {
        const isLastWord = index === words.length - 1;

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden mr-[0.25em] last:mr-0 align-bottom"
          >
            <motion.span
              className={`inline-block ${wordClassName}`}
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                duration: 0.8,
                delay: delayOffset + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
              {showAsterisk && isLastWord && (
                <span className="relative inline-block select-none">
                  <span
                    className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] font-normal leading-none pointer-events-none"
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
}
