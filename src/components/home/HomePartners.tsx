import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import type { Brand } from '@/types/Brand'

type HomePartnersProps = {
  brands: Brand[]
}

export default function HomePartners({ brands }: HomePartnersProps) {
  return (
    <section aria-labelledby="parcerias-title" className="pt-28 lg:pt-40">
      <div className="site-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            className="font-display text-ink text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.08] font-light tracking-[-0.025em]"
            id="parcerias-title"
          >
            Projetos e Parcerias
          </h2>
          <Link
            className="text-primary group inline-flex min-h-11 items-center gap-2 font-semibold"
            href="/projectos-parcerias"
          >
            <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">
              Ver projetos e parcerias
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:flex-wrap lg:gap-4">
          {brands.map(({ href, id, image, name }) => (
            <li className="lg:w-[calc((100%-5rem)/6)]" key={id}>
              <a
                className="group border-border/70 flex h-24 items-center justify-center rounded-xl border bg-white p-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(31,32,51,0.35)] lg:h-28 dark:border-transparent dark:bg-[#ebe6dd]"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="relative block h-full w-full">
                  <Image
                    alt={name}
                    className="object-contain"
                    fill
                    sizes="180px"
                    src={image}
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
