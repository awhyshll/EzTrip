import { motion } from 'framer-motion';

const STAGGER = 0.035;

/**
 * TextRoll — letter-by-letter roll animation on hover.
 * Each letter slides up (out) and a duplicate slides in from below.
 *
 * Props:
 *  children  — string to animate
 *  className — extra classes for the outer span
 *  center    — if true, stagger radiates from the center letter outward
 */
export function TextRoll({ children, className = '', center = false }) {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={`relative block overflow-hidden select-none ${className}`}
      style={{ lineHeight: 0.85 }}
    >
      {/* Top layer — slides up on hover */}
      <div aria-hidden="false">
        {children.split('').map((letter, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`top-${i}`}
              variants={{ initial: { y: 0 }, hovered: { y: '-100%' } }}
              transition={{ ease: 'easeInOut', delay }}
              className="inline-block"
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          );
        })}
      </div>

      {/* Bottom layer — slides in from below on hover */}
      <div className="absolute inset-0" aria-hidden="true">
        {children.split('').map((letter, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`bot-${i}`}
              variants={{ initial: { y: '100%' }, hovered: { y: 0 } }}
              transition={{ ease: 'easeInOut', delay }}
              className="inline-block"
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          );
        })}
      </div>
    </motion.span>
  );
}
