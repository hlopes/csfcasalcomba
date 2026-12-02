import { ArrowDown, ArrowUpRight, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const facts = [
  { label: 'Respostas sociais', value: 'Da creche à residência' },
  { label: 'Infância', value: 'Dos 4 meses aos 12 anos' },
  { label: 'Área Sénior', value: 'A partir dos 65 anos' },
  { label: 'Estrutura Residencial', value: 'Todos os dias, 24 horas' },
]

export default function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden">
      <div className="site-container grid items-center gap-y-10 pt-8 pb-12 lg:min-h-[calc(100svh-var(--header-height)-6.5rem)] lg:grid-cols-12 lg:gap-x-10 lg:pt-6 lg:pb-10">
        <div className="lg:col-span-5 text-center lg:text-left mb-8 lg:mb-0">
          <h1
            className="font-display text-ink rise-in text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.04] font-light tracking-[-0.03em] text-balance"
            id="home-title"
          >
            Uma instituição ao serviço da{' '}
            <span className="text-primary font-normal">comunidade</span>
          </h1>
          <p className="hidden lg:block rise-in mt-6 max-w-md text-lg leading-relaxed text-pretty [animation-delay:120ms]">
            Instituição Particular de Solidariedade Social em Casal Comba, com
            respostas sociais para a infância e para a terceira idade.
          </p>

          <div className="rise-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-6 [animation-delay:220ms] justify-center lg:justify-start">
            <a
              className="bg-primary text-primary-foreground group inline-flex min-h-13 items-center gap-3 rounded-md px-7 text-sm font-semibold tracking-[0.08em] uppercase shadow-[0_10px_24px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-14px_color-mix(in_oklab,var(--primary)_80%,transparent)]"
              href="#respostas"
            >
              Conhecer as respostas sociais
              <ArrowDown
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <Link
              className="hidden text-ink hover:text-primary decoration-primary lg:inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.08em] uppercase underline decoration-2 underline-offset-[0.5em] transition-colors"
              href="/contato"
            >
              <span>Contacto</span>
              <ArrowUpRight
                aria-hidden="true"
                className="text-primary size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="border-border rise-in mt-10 max-w-sm items-center gap-4 border-t pt-6 [animation-delay:320ms] hidden lg:flex">
            <span className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full">
              <Phone aria-hidden="true" className="size-4" />
            </span>
            <p className="text-sm leading-snug">
              <span className="block">Gabinete Técnico</span>
              <a
                className="font-display text-ink hover:text-primary text-xl tabular-nums transition-colors"
                href="tel:+351231201400"
              >
                231 201 400
              </a>
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="bg-primary/10 dark:bg-primary/12 absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
          <div
            aria-hidden="true"
            className="border-primary/35 absolute top-1/2 left-1/2 aspect-[1.15] w-[84%] translate-x-[-46%] translate-y-[-52%] -rotate-12 rounded-[50%] border"
          />
          <Image
            alt="Ilustração isométrica do edifício do Centro Social da Freguesia de Casal Comba"
            className="rise-in relative h-auto w-full drop-shadow-[0_30px_40px_rgba(31,32,51,0.18)] [animation-delay:150ms] [animation-duration:1.2s] dark:drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
            height={937}
            priority
            sizes="(min-width: 1390px) 790px, (min-width: 1024px) 56vw, 100vw"
            src="/images/home/edificio-isometrico.webp"
            width={1723}
          />
        </div>
      </div>

      <div className="site-container">
        <dl className="border-border grid grid-cols-2 border-t lg:grid-cols-4">
          {facts.map(({ label, value }) => (
            <div
              className="border-border py-6 pr-4 lg:border-l lg:py-8 lg:pl-8 lg:first:border-l-0 lg:first:pl-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0"
              key={label}
            >
              <dt className="text-xs font-semibold tracking-[0.14em] uppercase">
                {label}
              </dt>
              <dd className="font-display text-ink mt-2 text-lg leading-snug font-light lg:text-xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
