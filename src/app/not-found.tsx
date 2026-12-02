import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import PageHero from '@/components/page/PageHero'
import TextLink from '@/components/page/TextLink'

export default function NotFound() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <PageHero
        current="Página não encontrada"
        intro="A página que procura não existe. Pode ter mudado de endereço ou o link estar incompleto."
        title={
          <>
            <span className="text-primary font-normal">404</span> · Página não
            encontrada
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            className="bg-primary text-primary-foreground group inline-flex min-h-13 items-center gap-3 rounded-md px-7 text-sm font-semibold tracking-[0.08em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
            href="/"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            Voltar ao início
          </Link>
          <TextLink href="/#respostas" tone="ink">
            Ver respostas sociais
          </TextLink>
        </div>
      </PageHero>
    </main>
  )
}
