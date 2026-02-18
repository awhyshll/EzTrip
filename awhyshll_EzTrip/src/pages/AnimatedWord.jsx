import { motion } from 'framer-motion';

/**
 * AnimatedHeading
 * Splits `text` into words and animates each one up from below on mount.
 *
 * Props:
 *  text        — string to animate
 *  baseDelay   — delay before the first word starts (seconds)
 *  stagger     — delay between each word (seconds)
 *  gradient    — if true, wraps words in the gradientClass span
 *  gradientClass — Tailwind classes for the gradient (only used when gradient=true)
 */
export function AnimatedHeading({
  text,
  baseDelay = 0,
  stagger = 0.1,
  gradient = false,
  gradientClass = 'bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent',
}) {
  const words = text.split(' ');

  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.3em] last:mr-0">
          <motion.span
            className={`inline-block ${gradient ? gradientClass : ''}`}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: baseDelay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/**
 * AnimatedWordInView
 * Same as AnimatedHeading but triggers when the element enters the viewport
 * (uses whileInView instead of animate).
 */
export function AnimatedWordInView({
  text,
  baseDelay = 0,
  stagger = 0.1,
  gradient = false,
  gradientClass = '',
  className = '',
}) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.3em] last:mr-0">
          <motion.span
            className={`inline-block ${gradient ? gradientClass : ''}`}
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.65,
              delay: baseDelay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
