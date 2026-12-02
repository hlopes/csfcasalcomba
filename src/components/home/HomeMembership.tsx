import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function HomeMembership() {
  return (
    <section aria-labelledby="socio-title" className="pt-28 lg:pt-40">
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
              className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em]"
              id="socio-title"
            >
              Ajude-nos a crescer
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-white/90">
              Os sócios são fundamentais para a dinâmica e crescimento da nossa
              instituição. Agradecemos toda a contribuição, participação,
              colaboração e apoio.
            </p>
          </div>
          <div className="relative lg:col-span-5 lg:justify-self-end">
            <Link
              className="text-band group inline-flex min-h-13 items-center gap-3 rounded-md bg-white px-7 text-sm font-semibold tracking-[0.08em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
              href="/documentos"
            >
              Tornar-se Sócio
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
