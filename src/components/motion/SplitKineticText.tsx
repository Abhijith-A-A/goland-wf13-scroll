/**
 * Split kinetic headline reveal adapted from ibelick/motion-primitives TextEffect (MIT)
 * and React Bits split-text choreography (MIT + Commons Clause v1.0).
 * GPU-only transform + opacity; reduced-motion renders crisp static opacity transition.
 */
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SplitKineticTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
  inViewOnly?: boolean
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

export function SplitKineticText({
  text,
  className,
  as = 'h2',
  delay = 0,
  inViewOnly = false,
}: SplitKineticTextProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const Tag = as

  const motionProps = inViewOnly
    ? { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 'some' as const } }
    : { initial: 'hidden', animate: 'visible' }

  return (
    <Tag className={cn('leading-[1.06]', className)}>
      <motion.span
        {...motionProps}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduce ? 0 : 0.055,
              delayChildren: delay,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-y-clip align-baseline">
            <motion.span
              className="inline-block"
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: '88%' },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: reduce ? 0.2 : 0.58, ease: EASE_OUT },
                },
              }}
            >
              {word === 'GO.Land' ? <bdi dir="ltr">{word}</bdi> : word}
              {idx < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
