import { ArrowDown } from 'lucide-react'

import type { SocialResponse } from '@/data/responses-data'

type ResponseIndexProps = {
  responses: SocialResponse[]
}

export default function ResponseIndex({ responses }: ResponseIndexProps) {
  return (
    <nav aria-label="Respostas nesta página">
      <ol className="border-border grid border-t sm:grid-cols-3">
        {responses.map((response, index) => (
          <li
            className="border-border border-b sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            key={response.id}
          >
            <a
              className="group flex h-full items-start gap-4 py-5 sm:flex-col sm:gap-3 sm:py-7"
              href={`#${response.id}`}
            >
              <span className="font-display text-primary text-sm tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="flex-1">
                <span className="font-display text-ink group-hover:text-primary block text-xl leading-snug text-balance transition-colors">
                  {response.acronym ?? response.name}
                </span>
                <span className="mt-1 block text-sm leading-snug">
                  {response.audience}
                </span>
              </span>
              <ArrowDown
                aria-hidden="true"
                className="text-primary mt-1 size-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5 sm:mt-auto"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
