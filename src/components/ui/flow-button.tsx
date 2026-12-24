'use client'

import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Flow button (after @xubohuah on 21st.dev): an outlined pill that fills from
 * its centre on hover while one arrow leaves on the right and another arrives
 * on the left. Renders a link when `href` is given, otherwise a button.
 * `tone="dark"` is for dark panels (white outline, fills white).
 */
export function FlowButton({
  children,
  href,
  onClick,
  tone = 'light',
  size = 'md',
  className,
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  tone?: 'light' | 'dark'
  size?: 'md' | 'lg'
  className?: string
}) {
  const dark = tone === 'dark'
  const move = 'transition-all duration-[800ms] motion-reduce:transition-none'
  const cls = cn(
    'group relative inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-[100px] border-[1.5px] bg-transparent font-semibold',
    'transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:rounded-[12px] hover:border-transparent active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100',
    size === 'lg' ? 'min-h-14 px-10 text-base' : 'min-h-12 px-9 text-[15px]',
    dark
      ? 'border-white/55 text-white hover:text-[var(--st-ink)]'
      : 'border-[var(--st-ink)]/45 text-[var(--st-ink)] hover:text-white',
    className,
  )
  const inner = (
    <>
      <ArrowRight
        aria-hidden
        className={cn('absolute left-[-25%] z-[2] size-4 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:left-4', move)}
      />
      <span className={cn('relative z-[1] -translate-x-3 ease-out group-hover:translate-x-3', move)}>{children}</span>
      <span
        aria-hidden
        className={cn(
          'absolute left-1/2 top-1/2 aspect-square w-4 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-[125%] group-hover:opacity-100',
          dark ? 'bg-white' : 'bg-[var(--st-ink)]',
          move,
        )}
      />
      <ArrowRight
        aria-hidden
        className={cn('absolute right-4 z-[2] size-4 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:right-[-25%]', move)}
      />
    </>
  )
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}
