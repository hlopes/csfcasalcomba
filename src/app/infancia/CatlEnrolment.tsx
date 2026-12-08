import { CalendarClock, FileText, Info, Phone } from 'lucide-react'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

type DocumentGroup = {
  documents: string[]
  title: string
}

type Enrolment = {
  action: string
  groups: DocumentGroup[]
  label: string
  notes: string[]
  title: string
}

const intro = (action: string) =>
  `Vimos por este meio informar V. Ex.a, que se encontram abertas as inscrições para o Centro de Atividades de Tempos Livres, para o ano letivo 2026/2027, com a prestação de serviços ao nível do fornecimento de almoço, realização de atividades de animação/ocupação dos tempos livres e transporte. Caso esteja interessado em ${action} do seu Educando, deverá entregar, até ao dia 30 de Junho, os seguintes documentos:`

const householdDocuments = [
  'Comprovativo de ausência de rendimentos, quando se verificar uma situação de desemprego',
  'Comprovativo de Pensões de que os elementos do agregado familiar beneficiam (ex.: velhice, invalidez, sobrevivência, aposentação, reforma, rendas temporárias ou vitalícias, prestações a cargo de companhias de seguros ou fundos de pensões, pensões de alimentos)',
  'Comprovativo de Prestações Sociais de que os elementos do agregado familiar beneficiam (ex.: rendimento social de inserção, subsídio de desemprego, subsídio de doença, abonos)',
  'Comprovativo de Bolsas de Estudo e Formação Profissional de que os elementos do agregado familiar beneficiam',
  'Fotocópia do comprovativo de pagamento de empréstimo bancário sobre a habitação ou de renda de casa',
  'Fotocópia do comprovativo de despesas com saúde e medicação de uso continuado em caso de doença crónica',
  'Comprovativo de despesas com transportes (transportes públicos)',
  'Fotocópia do documento de Regulação das Responsabilidades Parentais, bem como da atribuição da Pensão de Alimentos (se aplicável)',
]

const incomeDocuments = [
  'Fotocópia da última Declaração de IRS e respetiva Nota de Liquidação, referente ao ano anterior',
  'Fotocópia do último recibo de vencimento do Encarregado de Educação e do cônjuge',
]

const HOUSEHOLD_TITLE = 'Rendimentos e despesas do agregado familiar'

const enrolments: Enrolment[] = [
  {
    action: 'fazer a inscrição',
    groups: [
      {
        documents: [
          'Fotocópia do Bilhete de Identidade, Cartão de Cidadão ou Certidão de Nascimento da criança',
          'Fotocópia de documento da Segurança Social que identifique o NISS (Nº de Identificação de Segurança Social) da criança',
          'Fotocópia do Boletim de Vacinas atualizado da criança',
          'Fotocópia do Cartão de Utente do Serviço Nacional de Saúde ou de outro subsistema de saúde a que a criança pertença',
          'Atestado/declaração médica, elaborada pelo Médico Assistente, comprovando a situação clínica da criança e se sofre de alguma doença infetocontagiosa, ou seja, declaração que indique que a criança pode frequentar a Instituição',
          'Declaração de um profissional de saúde qualificado que informe acerca da existência de alergias, intolerâncias alimentares e/ou necessidade de dietas específicas',
        ],
        title: 'Da criança',
      },
      {
        documents: [
          'Fotocópia do Cartão de Cidadão ou do Bilhete de Identidade e Cartão de Contribuinte do Encarregado de Educação',
        ],
        title: 'Do Encarregado de Educação',
      },
      {
        documents: [...incomeDocuments, ...householdDocuments],
        title: HOUSEHOLD_TITLE,
      },
    ],
    label: 'Inscrição',
    notes: [],
    title: 'Inscrição no CATL',
  },
  {
    action: 'renovar a inscrição',
    groups: [
      {
        documents: ['Fotocópia do Boletim de Vacinas atualizado da criança'],
        title: 'Da criança',
      },
      {
        documents: [...incomeDocuments, ...householdDocuments],
        title: HOUSEHOLD_TITLE,
      },
    ],
    label: 'Renovação da inscrição',
    notes: [
      'Em caso de alteração ao nível dos documentos de identificação da criança e/ou Encarregado de Educação é necessário entregar as respetivas fotocópias.',
      'Em caso de alteração da situação clínica da criança é necessário entregar uma declaração médica comprovativa.',
    ],
    title: 'Renovação da inscrição no CATL',
  },
]

function DocumentGroups({ groups }: Readonly<{ groups: DocumentGroup[] }>) {
  // Numbering runs on across groups so every document has a unique number.
  const offsets = groups.map((_, index) =>
    groups
      .slice(0, index)
      .reduce((sum, group) => sum + group.documents.length, 0)
  )

  return (
    <div className="mt-8 space-y-10">
      {groups.map(({ documents, title }, groupIndex) => (
        <section key={title}>
          <h3 className="text-ink flex items-baseline justify-between gap-4 text-xs font-semibold tracking-[0.12em] uppercase">
            {title}
            <span className="text-foreground/70 font-normal tracking-normal normal-case">
              {documents.length === 1
                ? '1 documento'
                : `${documents.length} documentos`}
            </span>
          </h3>
          <ol className="border-border mt-3 border-b">
            {documents.map((document, index) => {
              const counter = offsets[groupIndex] + index + 1

              return (
                <li
                  className="border-border grid grid-cols-[2.25rem_1fr] gap-x-2 border-t py-4"
                  key={document}
                  value={counter}
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-primary pt-0.5 text-sm tabular-nums"
                  >
                    {String(counter).padStart(2, '0')}
                  </span>
                  <span className="text-ink/90 leading-relaxed text-pretty">
                    {document}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}

function EnrolmentDialog({
  enrolment,
  primary,
}: Readonly<{
  enrolment: Enrolment
  primary: boolean
}>) {
  const { action, groups, label, notes, title } = enrolment
  const total = groups.reduce((sum, group) => sum + group.documents.length, 0)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className={cn(
            'inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md px-5 text-sm font-semibold tracking-[0.06em] uppercase transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5',
            primary
              ? 'bg-primary text-primary-foreground'
              : 'border-primary/40 text-primary hover:bg-primary/8 border'
          )}
          type="button"
        >
          <FileText aria-hidden="true" className="size-4" />
          {label}
        </button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[calc(100dvh-1.5rem)] max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-[1.75rem] border-0 p-0 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] sm:max-h-[calc(100dvh-4rem)] sm:max-w-[min(48rem,calc(100%-4rem))] dark:ring-1 dark:ring-white/10">
        <header className="border-border border-b px-6 pt-6 pr-16 pb-5 sm:px-10 sm:pt-10 sm:pr-20 sm:pb-8">
          <p className="text-primary text-xs font-semibold tracking-[0.14em] uppercase">
            CATL · Ano letivo 2026/2027
          </p>
          <DialogTitle className="font-display text-ink mt-3 text-[clamp(1.625rem,4.5vw,2.375rem)] leading-[1.1] font-light tracking-[-0.02em] text-balance">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-4 flex flex-wrap gap-2 text-sm sm:mt-5">
            <span className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-semibold">
              <CalendarClock aria-hidden="true" className="size-4" />
              Entrega até 30 de junho
            </span>
            <span className="border-border text-ink inline-flex items-center rounded-full border px-3.5 py-1.5">
              {total} documentos
            </span>
          </DialogDescription>
        </header>

        <div
          aria-label="Documentos a entregar"
          className="focus-visible:ring-primary/40 overflow-y-auto overscroll-contain px-6 py-8 text-[1.0625rem] outline-none focus-visible:ring-2 focus-visible:ring-inset sm:px-10 sm:py-10"
          role="region"
          tabIndex={0}
        >
          <p className="leading-relaxed text-pretty">{intro(action)}</p>

          <DocumentGroups groups={groups} />

          {notes.length > 0 && (
            <aside className="bg-surface mt-10 rounded-2xl p-6 sm:p-7">
              <p className="text-ink flex items-center gap-2 font-semibold">
                <Info aria-hidden="true" className="text-primary size-5" />
                Notas
              </p>
              <ul className="mt-3 space-y-3">
                {notes.map((note) => (
                  <li
                    className="before:bg-primary relative pl-5 leading-relaxed text-pretty before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full"
                    key={note}
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        <footer className="border-border flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 sm:px-10 sm:py-5">
          <a
            className="text-ink hover:text-primary inline-flex min-h-11 items-center gap-2 text-sm transition-colors"
            href="tel:+351231201400"
          >
            <Phone aria-hidden="true" className="text-primary size-4" />
            Dúvidas? <span className="font-semibold">231 201 400</span>
          </a>
          <DialogClose asChild>
            <button
              className="bg-primary text-primary-foreground inline-flex min-h-11 cursor-pointer items-center rounded-md px-6 text-sm font-semibold tracking-[0.06em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
              type="button"
            >
              Fechar
            </button>
          </DialogClose>
        </footer>
      </DialogContent>
    </Dialog>
  )
}

export default function CatlEnrolment() {
  return (
    <div className="bg-surface mt-10 rounded-2xl p-6 sm:p-8">
      <h3 className="font-display text-ink text-xl font-normal">
        Inscrições para o ano letivo 2026/2027
      </h3>
      <p className="mt-2 text-pretty">
        Consulte os documentos a entregar.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {enrolments.map((enrolment, index) => (
          <EnrolmentDialog
            enrolment={enrolment}
            key={enrolment.label}
            primary={index === 0}
          />
        ))}
      </div>
    </div>
  )
}
