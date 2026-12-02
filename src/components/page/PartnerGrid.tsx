import Image from 'next/image'

import type { Brand } from '@/data/projectos-parcerias/brands-data'

import { cn } from '@/lib/utils'

type PartnerGridProps = {
  brands: Brand[]
  className?: string
}

export default function PartnerGrid({ brands, className }: PartnerGridProps) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:flex-wrap lg:gap-4',
        className
      )}
    >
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
            <span className="sr-only">(abre numa nova janela)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
