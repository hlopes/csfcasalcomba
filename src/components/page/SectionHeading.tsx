import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  action?: ReactNode
  className?: string
  description?: ReactNode
  id: string
  title: ReactNode
}

export const sectionTitleClass =
  'font-display text-ink text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em]'

export default function SectionHeading({
  action,
  className,
  description,
  id,
  title,
}: SectionHeadingProps) {
  return (
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end', className)}>
      <h2 className={cn(sectionTitleClass, 'lg:col-span-6')} id={id}>
        {title}
      </h2>
      {(description || action) && (
        <div className="flex max-w-xl flex-col items-start gap-4 lg:col-span-6 lg:justify-self-end">
          {description && <p className="text-lg text-pretty">{description}</p>}
          {action}
        </div>
      )}
    </div>
  )
}
