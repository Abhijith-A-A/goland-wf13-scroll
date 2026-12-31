import { cn } from '@/lib/utils'

interface BrandWordProps {
  className?: string
}

/**
 * Enforces GO.Land brand rule: ALWAYS Latin letters "GO.Land" (capital G, capital O,
 * period, capital L, lowercase "and"), isolated LTR even inside Hebrew RTL text.
 */
export function BrandWord({ className }: BrandWordProps) {
  return (
    <bdi dir="ltr" className={cn('inline-block font-display tracking-[-0.025em] whitespace-nowrap', className)}>
      GO.Land
    </bdi>
  )
}

/**
 * Renders a localized string while safely wrapping any occurrence of "GO.Land"
 * in an LTR-isolated <bdi> so Hebrew BiDi never flips the period or letter order.
 */
export function RichBrandText({ text }: { text: string }) {
  if (!text.includes('GO.Land')) return <>{text}</>
  const parts = text.split('GO.Land')
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? <bdi dir="ltr">GO.Land</bdi> : null}
        </span>
      ))}
    </>
  )
}
