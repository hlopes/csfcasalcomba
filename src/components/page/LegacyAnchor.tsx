'use client'

import { useEffect } from 'react'

type LegacyAnchorProps = {
  /** Anchor ids in the order the old numbered query values used. */
  ids: string[]
  /** Old query parameter, e.g. `tab` for `/infancia?tab=3`. */
  param: string
}

/**
 * Older links used numbered query params (`?tab=3`, `?section=2`).
 * Pages are now single scrolling documents with anchors, so map the old
 * number to its anchor and scroll there.
 */
export default function LegacyAnchor({ ids, param }: LegacyAnchorProps) {
  useEffect(() => {
    if (window.location.hash) {
      return
    }

    const value = Number(new URLSearchParams(window.location.search).get(param))
    const id = Number.isInteger(value) ? ids[value - 1] : undefined

    if (id) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [ids, param])

  return null
}
