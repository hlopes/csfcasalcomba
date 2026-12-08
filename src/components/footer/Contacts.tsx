import { cn } from '@/lib/utils'

const phoneGroups = [
  {
    numbers: ['933 573 804', '231 201 400'],
    title: 'Serviços Administrativos e Área Sénior Recepção',
  },
  {
    numbers: ['933 573 804', '231 201 401'],
    title: 'Creche',
  },
  {
    numbers: ['934 580 002'],
    title: 'CATL',
  },
]

type ContactsProps = {
  className?: string
}

export default function Contacts({ className }: Readonly<ContactsProps>) {
  return (
    <dl
      className={cn(
        'grid gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-3',
        className
      )}
    >
      {phoneGroups.map(({ numbers, title }) => (
        <div key={title}>
          <dt className="text-ink mb-1 text-sm font-semibold">{title}</dt>
          {numbers.map((number) => (
            <dd key={number}>
              <a
                className="hover:text-primary inline-flex min-h-9 items-center tabular-nums transition-colors"
                href={`tel:+351${number.replaceAll(' ', '')}`}
              >
                {number}
              </a>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  )
}
