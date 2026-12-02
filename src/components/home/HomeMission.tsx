import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

type HomeMissionProps = {
  mission: string
  values: string[]
}

export default function HomeMission({ mission, values }: HomeMissionProps) {
  return (
    <section
      aria-labelledby="missao-title"
      className="overflow-x-clip pt-28 pb-6 lg:pt-40"
    >
      <div className="site-container grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="border-primary/35 absolute -inset-2 translate-x-2 translate-y-3 rounded-[2.25rem] border sm:-inset-4 sm:translate-x-6 sm:translate-y-6"
          />
          <div className="bg-surface relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              alt="Edifício do Centro Social da Freguesia de Casal Comba"
              className="object-cover"
              fill
              sizes="(min-width: 1390px) 680px, (min-width: 1024px) 48vw, 92vw"
              src="/images/home/facade.jpg"
            />
          </div>
          <div className="bg-band absolute -bottom-6 left-5 flex max-w-[15rem] flex-col rounded-2xl px-6 py-5 text-white shadow-[0_20px_40px_-20px_rgba(14,116,144,0.7)] sm:left-8">
            <span className="font-display text-4xl leading-none font-light">
              IPSS
            </span>
            <span className="mt-2 text-sm leading-snug text-white/90">
              Instituição Particular de Solidariedade Social
            </span>
          </div>
        </div>

        <div className="pt-6 lg:col-span-5 lg:col-start-8 lg:pt-0">
          <h2
            className="font-display text-ink text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em]"
            id="missao-title"
          >
            Missão
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-pretty">{mission}</p>

          <h3 className="text-ink mt-10 text-xs font-semibold tracking-[0.14em] uppercase">
            Valores
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {values.map((value) => (
              <li
                className="border-border text-ink rounded-full border px-3.5 py-1.5 text-sm"
                key={value}
              >
                {value}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
            <Link
              className="text-primary group inline-flex min-h-11 items-center gap-2 font-semibold"
              href="/instituicao"
            >
              <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
                Conhecer a instituição
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              className="text-ink hover:text-primary group inline-flex min-h-11 items-center gap-2 font-semibold transition-colors"
              href="/documentos"
            >
              <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
                Estatutos e contas
              </span>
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
