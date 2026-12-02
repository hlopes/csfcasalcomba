import type { Metadata } from 'next'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import HomeMembership from '@/components/home/HomeMembership'
import PageHero from '@/components/page/PageHero'
import SectionHeading from '@/components/page/SectionHeading'
import { data as boards } from '@/data/instituicao/boards-data'
import { data as quickLinks } from '@/data/instituicao/links-data'
import { data as values } from '@/data/instituicao/values-data'
import { data as visionAndMission } from '@/data/instituicao/vision-mission-data'

const statements = visionAndMission.map(({ description, id, title }) => ({
  id,
  text:
    typeof description === 'string'
      ? description.replace(/\s+/g, ' ').trim()
      : '',
  title,
}))

export const metadata: Metadata = {
  description:
    'Conheça a história, missão, visão, valores e órgãos sociais do Centro Social da Freguesia de Casal Comba.',
  openGraph: {
    description:
      'Conheça a história, missão, visão, valores e órgãos sociais do Centro Social da Freguesia de Casal Comba.',
    images: [
      {
        alt: 'Edifício do Centro Social da Freguesia de Casal Comba',
        height: 1026,
        url: '/images/home/facade.jpg',
        width: 1942,
      },
    ],
    title: 'A Instituição',
    url: '/instituicao',
  },
  title: 'A Instituição',
  twitter: {
    card: 'summary_large_image',
    description:
      'Conheça a história, missão, visão, valores e órgãos sociais do Centro Social da Freguesia de Casal Comba.',
    images: ['/images/home/facade.jpg'],
    title: 'A Instituição',
  },
}

export default function Instituicao() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <PageHero
        current="A Instituição"
        image={{
          alt: 'Edifício do Centro Social da Freguesia de Casal Comba',
          height: 1026,
          src: '/images/home/facade.jpg',
          width: 1942,
        }}
        intro="O Centro Social da Freguesia de Casal Comba é uma Instituição Particular de Solidariedade Social, com sede em Casal Comba, Concelho de Mealhada."
        title="A Instituição"
      />

      <section aria-label="Visão e Missão" className="pt-24 lg:pt-36">
        <div className="site-container grid gap-14 lg:grid-cols-2 lg:gap-10">
          {statements.map(({ id, text, title }) => (
            <div className="border-border border-t pt-8 lg:pt-10" key={id}>
              <h2 className="font-display text-primary text-3xl font-light tracking-[-0.02em]">
                {title}
              </h2>
              <p className="font-display text-ink mt-6 text-[clamp(1.25rem,1.9vw,1.5rem)] leading-[1.5] font-light text-pretty">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="valores-title" className="pt-24 lg:pt-36">
        <div className="site-container">
          <SectionHeading
            description="Os princípios que orientam a atuação da instituição, dos dirigentes aos colaboradores."
            id="valores-title"
            title="Valores"
          />
          <ol className="mt-12 lg:mt-16">
            {values.map(({ description, title }, index) => (
              <li
                className="border-border grid gap-3 border-t py-8 md:grid-cols-12 md:gap-8 lg:py-10"
                key={title}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-primary text-sm tabular-nums md:col-span-1 md:pt-1.5"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-ink text-2xl leading-snug font-light text-balance md:col-span-4">
                  {title}
                </h3>
                <p className="leading-relaxed text-pretty md:col-span-7">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="orgaos-title" className="pt-24 lg:pt-36">
        <div className="site-container">
          <SectionHeading
            description="Órgãos eleitos e responsáveis por representar e gerir a organização, tomando decisões importantes e assegurando o cumprimento das leis e regulamentos."
            id="orgaos-title"
            title="Órgãos Sociais"
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
            {boards.map(({ id, members, title }) => (
              <li
                className="bg-surface rounded-[2rem] p-7 sm:p-9 md:last:col-span-2 lg:last:col-span-1"
                key={id}
              >
                <h3 className="font-display text-ink text-2xl font-light">
                  {title}
                </h3>
                <dl className="mt-6">
                  {members.map(({ names, note, role }) => (
                    <div
                      className="border-border border-t py-4 last:pb-0"
                      key={role}
                    >
                      <dt className="text-ink text-xs font-semibold tracking-[0.12em] uppercase">
                        {role}
                      </dt>
                      {names.map((name) => (
                        <dd className="mt-1 leading-snug" key={name}>
                          {name}
                        </dd>
                      ))}
                      {note && (
                        <dd className="text-primary mt-1 text-sm">{note}</dd>
                      )}
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="saber-mais-title" className="pt-24 lg:pt-36">
        <div className="site-container">
          <SectionHeading id="saber-mais-title" title="Organização e contas" />
          <ul className="border-border mt-10 border-b lg:mt-14">
            {quickLinks.map(({ description, href, title }) => (
              <li className="border-border border-t" key={href}>
                <Link
                  className="group grid min-h-11 items-center gap-1 py-6 sm:grid-cols-12 sm:gap-8 lg:py-8"
                  href={href}
                >
                  <span className="font-display text-ink group-hover:text-primary text-2xl font-light transition-colors sm:col-span-6 lg:text-3xl">
                    {title}
                  </span>
                  <span className="sm:col-span-5">{description}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="text-primary hidden size-5 justify-self-end transition-transform duration-300 group-hover:translate-x-1 sm:col-span-1 sm:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HomeMembership />
    </main>
  )
}
