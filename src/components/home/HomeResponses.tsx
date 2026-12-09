import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import type { SocialResponseGroup } from '@/data/responses-data'

import { cn } from '@/lib/utils'

type HomeResponsesProps = {
  groups: SocialResponseGroup[]
}

export default function HomeResponses({ groups }: HomeResponsesProps) {
  return (
    <section
      aria-labelledby="respostas-title"
      className="scroll-mt-[var(--header-height)] pt-24 lg:pt-36"
      id="respostas"
    >
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            className="font-display text-ink text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em] lg:col-span-6"
            id="respostas-title"
          >
            Respostas sociais
          </h2>
          <p className="max-w-xl text-lg text-pretty lg:col-span-6 lg:justify-self-end">
            Da creche à estrutura residencial, encontre a resposta adequada à
            idade e à situação do seu familiar.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-20 lg:mt-20 lg:gap-28">
          {groups.map((group) => (
            <div
              aria-labelledby={`grupo-${group.id}`}
              className="border-border grid gap-10 border-t pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-12"
              key={group.id}
              role="group"
            >
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
                  <h3
                    className="font-display text-ink text-3xl font-light tracking-[-0.02em]"
                    id={`grupo-${group.id}`}
                  >
                    {group.title}
                  </h3>
                  <p className="mt-2">{group.range}</p>
                  <Link
                    className="text-primary group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold"
                    href={group.href}
                  >
                    <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
                      {group.linkText}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>

              <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3 lg:col-span-9">
                {group.responses.map((response) => (
                  <li
                    className="group relative flex flex-col"
                    key={response.id}
                  >
                    <div className="bg-surface relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image
                        alt=""
                        className={cn(
                          'object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]',
                          response.imagePosition === 'top' && 'object-top'
                        )}
                        fill
                        sizes="(min-width: 1390px) 330px, (min-width: 768px) 30vw, 92vw"
                        src={response.image}
                      />
                      {response.enrolment && (
                        <span className="bg-background/92 text-ink absolute top-3 left-3 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                          {response.enrolment}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col pt-5">
                      <h4 className="font-display text-ink text-xl leading-snug font-normal text-balance">
                        <Link
                          className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-focus-within:after:outline-3 group-focus-within:after:outline-offset-4 group-focus-within:after:outline-[var(--primary)] focus-visible:outline-none"
                          href={response.href}
                        >
                          {response.name}
                          {response.acronym && (
                            <span className="text-primary font-light whitespace-nowrap">
                              {' '}
                              · {response.acronym}
                            </span>
                          )}
                        </Link>
                      </h4>

                      <dl className="mt-4 space-y-3 text-[0.9375rem] leading-snug">
                        <div>
                          <dt className="text-ink text-xs font-semibold tracking-[0.12em] uppercase">
                            Para quem
                          </dt>
                          <dd className="mt-0.5">{response.audience}</dd>
                        </div>
                        <div>
                          <dt className="text-ink text-xs font-semibold tracking-[0.12em] uppercase">
                            Horário
                          </dt>
                          <dd className="mt-0.5">{response.hours}</dd>
                        </div>
                      </dl>

                      <span
                        aria-hidden="true"
                        className="text-primary mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold"
                      >
                        Saber mais
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
