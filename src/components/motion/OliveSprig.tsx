import { cn } from '@/lib/utils'

/**
 * Refined, minimal olive-leaf sprig accent echoing GO.Land's lodge crest motif.
 * Strictly decorative (aria-hidden), single-color crisp vector strokes.
 */
export function OliveSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 28"
      fill="none"
      aria-hidden="true"
      className={cn('inline-block shrink-0 text-olive', className)}
    >
      <path
        d="M4 22C20 14 40 10 66 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 16C14 9 19 4 24 6C26 11 23 15 18 16Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M34 12C32 5 39 2 43 5C43 10 39 13 34 12Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M30 13C34 20 29 25 24 22C23 18 26 14 30 13Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M49 10C53 17 48 22 43 19C42 15 45 11 49 10Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M57 9C59 3 66 2 69 5C68 10 62 11 57 9Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  )
}
