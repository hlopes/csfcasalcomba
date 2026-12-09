import Image from 'next/image'
import type { ReactNode } from 'react'

import type { SocialResponse } from '@/data/responses-data'

import { cn } from '@/lib/utils'

type ResponseSectionProps = {
  children?: ReactNode
  priority?: boolean
  response: SocialResponse
  reversed?: boolean
}

const labelClass = 'text-ink text-xs font-semibold tracking-[0.12em] uppercase'

export default function ResponseSection({
  children,
  priority = false,
  response,
  reversed = false,
}: ResponseSectionProps) {
  const titleId = `${response.id}-title`

  return (
    <section
      aria-labelledby={titleId}
      className="pt-20 lg:pt-28"
      id={response.id}
    >
      <div className="site-container">
        <div className="border-border grid gap-10 border-t pt-10 lg:grid-cols-12 lg:gap-x-10 lg:pt-14">
          <div
            className={cn(
              'lg:col-span-5',
              reversed && 'lg:order-last lg:col-start-8'
            )}
          >
            <div className="bg-surface relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <Image
                alt=""
                className={cn(
                  'object-cover',
                  response.imagePosition === 'top' && 'object-top'
                )}
                fill
                priority={priority}
                sizes="(min-width: 1390px) 560px, (min-width: 1024px) 40vw, 92vw"
                src={response.image}
              />
              {response.enrolment && (
                <span className="bg-background/92 text-ink absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm">
                  {response.enrolment}
                </span>
              )}
            </div>
          </div>

          <div
            className={cn(
              'lg:col-span-6',
              reversed ? 'lg:col-start-1' : 'lg:col-start-7'
            )}
          >
            <h2
              className="font-display text-ink text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-light tracking-[-0.025em] text-balance"
              id={titleId}
            >
              {response.name}
              {response.acronym && (
                <span className="text-primary whitespace-nowrap">
                  {' '}
                  · {response.acronym}
                </span>
              )}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-pretty">
              {response.description}
            </p>

            <dl className="border-border mt-10 grid gap-6 border-t pt-6 sm:grid-cols-2 sm:gap-8">
              <div>
                <dt className={labelClass}>Para quem</dt>
                <dd className="font-display text-ink mt-2 text-lg leading-snug font-light">
                  {response.audience}
                </dd>
              </div>
              <div>
                <dt className={labelClass}>Horário</dt>
                <dd className="font-display text-ink mt-2 text-lg leading-snug font-light">
                  {response.hours}
                </dd>
              </div>
            </dl>

            <h3 className={cn(labelClass, 'border-border mt-8 border-t pt-6')}>
              Serviços e atividades
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {response.services.map((service) => (
                <li
                  className="border-border text-ink rounded-full border px-3.5 py-1.5 text-sm"
                  key={service}
                >
                  {service}
                </li>
              ))}
            </ul>

            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
