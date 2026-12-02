import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

type CtaBandProps = {
  action: {
    href: string
    label: string
  }
  children: ReactNode
  id: string
  title: string
}

export default function CtaBand({ action, children, id, title }: CtaBandProps) {
  return (
    <section aria-labelledby={id} className="pt-24 lg:pt-36">
      <div className="site-container">
        <div className="bg-band relative grid gap-8 overflow-hidden rounded-[2rem] px-7 py-12 text-white sm:px-12 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-20 size-80 rounded-full border border-white/20"
          />
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-6 size-56 rounded-full bg-white/6"
          />
          <div className="relative lg:col-span-7">
            <h2
              className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em] text-balance"
              id={id}
            >
              {title}
            </h2>
            <div className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-white/90 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:decoration-white/50 [&_a]:underline-offset-4 [&_a:hover]:decoration-white">
              {children}
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:justify-self-end">
            <Link
              className="text-band group inline-flex min-h-13 items-center gap-3 rounded-md bg-white px-7 text-sm font-semibold tracking-[0.08em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
              href={action.href}
            >
              {action.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
