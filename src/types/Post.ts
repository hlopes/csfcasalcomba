export type Post = {
  description: string
  /** How the image fills its frame; use contain for graphics and logos. */
  fit?: 'contain' | 'cover'
  icon: string
  id: number
  title: string
  url?: string
}
