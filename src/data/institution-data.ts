export type Institution = {
  /** Public inbox, shown on the site and used as the fallback recipient address. */
  email: string
  name: string
  /** How the website identifies itself, e.g. in the sender address. */
  website: string
}

export const institution: Institution = {
  email: 'csfcc.geral@csfcasalcomba.com',
  name: 'Centro Social da Freguesia de Casal Comba',
  website: 'www.csfcasalcomba.com',
}
