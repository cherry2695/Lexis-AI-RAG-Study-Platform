import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedLetterProps {
  key?: string;
  char: string;
  index: number;
  totalChars: number;
  progress: MotionValue<number>;
}

export function AnimatedLetter({
  char,
  index,
  totalChars,
  progress,
}: AnimatedLetterProps) {
  const charProgress = totalChars > 0 ? index / totalChars : 0;
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);

  // If start is close to end, prevent zero-range
  const safeEnd = end <= start ? start + 0.01 : end;

  const opacity = useTransform(progress, [start, safeEnd], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

interface ScrollRevealParagraphProps {
  text: string;
  className?: string;
}

export function ScrollRevealParagraph({
  text,
  className = '',
}: ScrollRevealParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.25'],
  });

  const chars = text.split('');
  const totalChars = chars.length;

  return (
    <p
      ref={containerRef}
      id="scroll-reveal-paragraph"
      className={`leading-relaxed text-[#DEDBC8] ${className}`}
    >
      {chars.map((char, i) => (
        <AnimatedLetter
          key={`char-${i}-${char}`}
          char={char}
          index={i}
          totalChars={totalChars}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}
