import { ArrowUpRight, BookOpenIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import Contacts from '@/components/footer/Contacts'
import FacebookIcon from '@/components/icons/FacebookIcon'
import { institution } from '@/data/institution-data'
import { menuData } from '@/data/menu-data'

const EMAIL = institution.email
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Centro+Social+da+Freguesia+de+Casal+Comba'

const siteLinks = menuData.flatMap((entry) =>
  entry.submenu
    ? entry.submenu.map((item) => ({ path: item.path, title: item.title }))
    : [{ path: entry.path, title: entry.title }]
)

const headingClass =
  'font-display text-ink mb-5 text-xl font-light tracking-[-0.01em]'

export default function Footer() {
  return (
    <footer className="bg-surface text-foreground mt-24 lg:mt-36">
      <div className="site-container pt-16 lg:pt-24">
        <div className="flex flex-col gap-10 pb-14 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <div className="max-w-2xl">
            <a
              className="font-display text-ink hover:text-primary decoration-primary/40 hover:decoration-primary text-[clamp(1.4rem,4.2vw,3.25rem)] leading-tight font-light tracking-[-0.02em] break-all underline decoration-1 underline-offset-[0.25em] transition-colors sm:break-normal"
              href={`mailto:${EMAIL}`}
            >
              {EMAIL}
            </a>
            <p className="mt-5 max-w-lg text-pretty">
              O Centro Social da Freguesia de Casal Comba é uma Instituição
              Particular de Solidariedade Social.
            </p>
          </div>
          <Link
            className="border-border block w-24 shrink-0 lg:border-l lg:pl-10"
            href="/"
          >
            <Image
              alt="Centro Social da Freguesia de Casal Comba — início"
              className="h-auto w-full"
              height={153}
              src="/images/logo/logo-small.png"
              width={121}
            />
          </Link>
        </div>

        <div className="border-border grid gap-12 border-t py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Onde Estamos</h2>
            <address className="not-italic">
              Centro Social da Freguesia de Casal Comba
              <br />
              Rua da Portela, nº16
              <br />
              3050-151 Casal Comba
            </address>
            <a
              className="text-primary group mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold"
              href={MAPS_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="underline decoration-1 group-hover:decoration-2">
                Ver no mapa
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(abre numa nova janela)</span>
            </a>
          </div>

          <div className="lg:col-span-5">
            <h2 className={headingClass}>Contactos</h2>
            <Contacts />
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-2">
            <h2 className={headingClass}>Navegação</h2>
            <ul className="space-y-1">
              {siteLinks.map(({ path, title }) => (
                <li key={path}>
                  <Link
                    className="hover:text-primary inline-flex min-h-9 items-center transition-colors"
                    href={path ?? '/'}
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className={headingClass}>Ligações</h2>
            <ul className="space-y-1">
              <li>
                <a
                  className="hover:text-primary inline-flex min-h-9 items-center gap-2 transition-colors"
                  href="https://www.facebook.com/csfcasalcomba/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <FacebookIcon className="text-primary size-4" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary inline-flex min-h-9 items-center gap-2 transition-colors"
                  href="https://www.livroreclamacoes.pt/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <BookOpenIcon className="size-4 text-red-600" />
                  Livro de Reclamações
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-border flex flex-col gap-2 border-t py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} CSFCC. Todos os direitos
            reservados.
          </p>
          <p className="tabular-nums">NIF 503 247 367</p>
        </div>
      </div>
    </footer>
  )
}
