import { motion } from 'framer-motion';

/**
 * Shared word-by-word slide-up reveal component.
 *
 * Usage:
 *   <AnimatedHeading text="All Destinations" baseDelay={0.1} stagger={0.12} className="text-4xl font-bold text-white" />
 *
 * Props:
 *   text        – the full string to animate word by word
 *   baseDelay   – delay before the first word starts (seconds)
 *   stagger     – extra delay added per word (seconds)
 *   className   – classes applied to the outer wrapper element (h1/h2/p/span)
 *   as          – the HTML tag to render ('h1' | 'h2' | 'h3' | 'p' | 'span'), default 'span'
 *   gradient    – if true, applies a gradient clip to every word
 *   gradientClass – Tailwind gradient classes (overrides default)
 *   once        – if true, only animates when element enters viewport (whileInView), default false (animates on mount)
 */
export function AnimatedWord({ word, delay, gradient = false, gradientClass }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0">
      <motion.span
        className={`inline-block ${
          gradient
            ? gradientClass ||
              'bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent'
            : ''
        }`}
        initial={{ y: '110%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Viewport-triggered version — animates when element scrolls into view.
 */
export function AnimatedWordInView({ word, delay, gradient = false, gradientClass }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0">
      <motion.span
        className={`inline-block ${
          gradient
            ? gradientClass ||
              'bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent'
            : ''
        }`}
        initial={{ y: '110%', opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.7,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Full heading component — splits text into words and animates each one.
 * Uses whileInView so it triggers as the element enters the viewport.
 */
export function AnimatedHeading({
  text,
  baseDelay = 0.05,
  stagger = 0.1,
  className = '',
  as: Tag = 'span',
  gradient = false,
  gradientClass,
}) {
  const words = text.split(' ');
  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <AnimatedWordInView
          key={`${word}-${i}`}
          word={word}
          delay={baseDelay + i * stagger}
          gradient={gradient}
          gradientClass={gradientClass}
        />
      ))}
    </Tag>
  );
}
