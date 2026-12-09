import type { Metadata } from 'next'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

import HomeMembership from '@/components/home/HomeMembership'
import PageHero from '@/components/page/PageHero'
import PartnerGrid from '@/components/page/PartnerGrid'
import SectionHeading from '@/components/page/SectionHeading'
import {
  iefp,
  data as partnershipsData,
} from '@/data/projectos-parcerias/brands-data'
import { data as projectsData } from '@/data/projectos-parcerias/posts-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  description:
    'Conheça os projetos sociais desenvolvidos e as entidades parceiras do Centro Social da Freguesia de Casal Comba.',
  openGraph: {
    description:
      'Conheça os projetos sociais desenvolvidos e as entidades parceiras do Centro Social da Freguesia de Casal Comba.',
    images: [
      {
        alt: 'Projetos e Parcerias do Centro Social da Freguesia de Casal Comba',
        height: 1026,
        url: '/images/home/facade.jpg',
        width: 1942,
      },
    ],
    title: 'Projetos e Parcerias',
    url: '/projectos-parcerias',
  },
  title: 'Projetos e Parcerias',
  twitter: {
    card: 'summary_large_image',
    description:
      'Conheça os projetos sociais desenvolvidos e as entidades parceiras do Centro Social da Freguesia de Casal Comba.',
    images: ['/images/home/facade.jpg'],
    title: 'Projetos e Parcerias',
  },
}

export default function ProjectosParcerias() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <PageHero
        current="Projetos e Parcerias"
        intro="Os nossos projetos sociais são concebidos para atender às necessidades urgentes da comunidade, promovendo o desenvolvimento sustentável e melhorando a qualidade de vida de indivíduos e famílias."
        title="Projetos e Parcerias"
      />

      <section aria-labelledby="projetos-title" className="pt-6 lg:pt-10">
        <div className="site-container">
          <h2 className="sr-only" id="projetos-title">
            Projetos
          </h2>
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-10">
            {projectsData.map(
              (
                { description, fit, icon, id, imagePosition, title, url },
                index
              ) => (
                <li className="group relative flex flex-col" key={id}>
                  <div
                    className={cn(
                      'relative aspect-[16/10] overflow-hidden rounded-[2rem]',
                      fit === 'contain'
                        ? 'border-border/70 border bg-white dark:border-transparent dark:bg-[#ebe6dd]'
                        : 'bg-surface'
                    )}
                  >
                    <Image
                      alt=""
                      className={cn(
                        'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]',
                        fit === 'contain'
                          ? 'object-contain p-6'
                          : 'object-cover',
                        imagePosition === 'top' && 'object-top'
                      )}
                      fill
                      // The first row of cards sits right under the hero and
                      // holds the page's LCP image, so don't lazy-load it.
                      loading={index < 2 ? 'eager' : 'lazy'}
                      sizes="(min-width: 1390px) 670px, (min-width: 768px) 46vw, 92vw"
                      src={icon}
                    />
                  </div>
                  <h3 className="font-display text-ink mt-6 text-2xl leading-snug font-light text-balance lg:text-3xl">
                    <a
                      className="after:absolute after:inset-0 after:rounded-[2rem] after:content-[''] group-focus-within:after:outline-3 group-focus-within:after:outline-offset-4 group-focus-within:after:outline-[var(--primary)] focus-visible:outline-none"
                      href={url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {title}
                      <span className="sr-only"> (abre numa nova janela)</span>
                    </a>
                  </h3>
                  <p className="mt-4 leading-relaxed text-pretty">
                    {description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                  >
                    Saber mais
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </li>
              )
            )}
          </ul>

          <a
            className="border-border/70 mt-16 flex items-center justify-center rounded-[2rem] border bg-white px-6 py-8 transition-shadow duration-300 hover:shadow-[0_14px_28px_-18px_rgba(31,32,51,0.35)] sm:px-10 lg:mt-24 lg:py-10 dark:border-transparent dark:bg-[#ebe6dd]"
            href={iefp.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image
              alt="IEFP, Pessoas 2030, Algarve 2030, Portugal 2030 — Cofinanciado pela União Europeia"
              className="h-auto w-full max-w-[654px]"
              height={51}
              sizes="(min-width: 768px) 654px, 86vw"
              src={iefp.image}
              width={654}
            />
            <span className="sr-only"> (abre numa nova janela)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="parcerias-title" className="pt-24 lg:pt-36">
        <div className="site-container">
          <SectionHeading
            description="No centro da nossa missão está a crença de que mudanças significativas são melhor alcançadas através da colaboração."
            id="parcerias-title"
            title="Parcerias"
          />
          <PartnerGrid brands={partnershipsData} className="mt-12 lg:mt-16" />
        </div>
      </section>

      <HomeMembership />
    </main>
  )
}
