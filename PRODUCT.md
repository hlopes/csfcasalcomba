# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is families looking for care: parents and guardians of children, and relatives of older people. They come to check which service fits, who it is for, what it includes, its hours, and how to reach the institution about it. Visitors are likely to include older people, and relatives browsing on phones.

Secondary audiences are the local community, current and prospective members (sócios), partner entities, and anyone checking governance and accounts.

## Product Purpose

The public website of the Centro Social da Freguesia de Casal Comba, an Instituição Particular de Solidariedade Social (IPSS) based in Casal Comba, concelho da Mealhada. It presents the institution and its social responses for childhood and older age, publishes its governing bodies and documents, and provides ways to get in touch.

Success is trust: a visitor leaves seeing that the institution is real, well run and transparent, whether or not they act during that visit. Calls, messages, enrolments, new members and IRS consignment matter, but come after that.

## Positioning

- Rooted in the freguesia of Casal Comba, serving its community directly and close to families' homes.
- One institution covers childhood and older age: Creche, AAAF, CATL, Serviço de Apoio Domiciliário, Centro de Dia and Estrutura Residencial para Pessoas Idosas.
- Openly governed: an IPSS with named governing bodies, published statutes and yearly accounts.
- Open to everyone: it serves residents whatever their political, religious or philosophical beliefs, as its stated vision says.

## Operating Context

- Content is maintained in the repository as typed data under `src/data/`; institutional documents are links to files on Google Drive.
- Contact happens by phone (separate numbers per service), by email, through the site's contact form, or in person at Rua da Portela, nº 16, 3050-151 Casal Comba.
- Governing bodies and published accounts change over time (mandates, new fiscal years).
- Enrolment and renewal are seasonal. An IRS consignment announcement exists in the code and is switched off until the campaign is active again.

## Capabilities and Constraints

- Sections: home, A Instituição, Área Sénior, Infância, Projetos e Parcerias, Documentos, organograma and Contacto.
- The contact form sends email and is protected against automated submissions.
- External links include the institution's Facebook page and the Livro de Reclamações.
- All user-facing copy is European Portuguese.
- Domain terms: IPSS, respostas sociais, utente, sócio, Creche, AAAF (Atividades de Animação e Apoio à Família), CATL (Centro de Atividades de Tempos Livres), SAD (Serviço de Apoio Domiciliário), CD (Centro de Dia), ERPI (Estrutura Residencial para Pessoas Idosas).
- Technical constraints and project conventions are defined in `AGENTS.md` and `docs/agents/`.

## Brand Commitments

- Official name: **Centro Social da Freguesia de Casal Comba** (short form CSFCC). "Centro Social e Paroquial de Casal Comba" is not the official name; do not use it.
- The current logo stays as the institution's mark: `public/images/logo/logo.png` and `public/images/logo/logo-small.png`.
- Existing Portuguese copy stays unless a change is explicitly requested.
- The current colours and typefaces are not binding.

## Evidence on Hand

- Photographs and video in `public/images/`, organised by section, including the building facade (`home/facade.jpg`) and the home video (`home/file.mp4`).
- Service descriptions, activities, hours and eligibility: `src/data/infancia/tabs-data.tsx` and `src/data/area-senior/tabs-data.tsx`.
- Mission, vision, values and governing bodies: `src/data/instituicao/`.
- Statutes, member application form, accounts and activity reports, and project documents: `src/data/documentos/docs-data.tsx`.
- Organisation chart: `public/images/organograma/organograma.svg`.
- Projects and partner logos: `src/data/projectos-parcerias/` and `public/images/projectos-parcerias/`.
- Tax number (NIF) 503 247 367.

The repository holds no testimonials, usage figures, capacity or vacancy numbers, fees, awards or founding history. Future work must not invent them.

## Product Principles

1. Trust comes from verifiable facts: names, documents, hours, places and real contacts, never unsupported claims.
2. Families seeking care come first when needs compete.
3. A family should find the service that matches their relative's age and situation, and how to reach it, without knowing the institution's acronyms beforehand.
4. Present one institution that cares for both children and older people, open to everyone in the community.
5. Keep governance and accounts easy to find and current.

## Accessibility & Inclusion

Meet WCAG 2.2 AA. Pay particular attention to text size, contrast and touch targets for older visitors and for use on phones.
