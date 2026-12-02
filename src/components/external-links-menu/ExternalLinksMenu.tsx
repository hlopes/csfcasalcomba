'use client'

import { motion } from 'motion/react'
import { BookOpen, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'

import FacebookIcon from '@/components/icons/FacebookIcon'

const links = [
  {
    href: 'https://www.facebook.com/csfcasalcomba/',
    icon: FacebookIcon,
    iconClassName: 'text-primary',
    label: 'Facebook',
  },
  {
    href: 'https://www.livroreclamacoes.pt/',
    icon: BookOpen,
    iconClassName: 'text-red-600',
    label: 'Livro de Reclamações',
  },
]

export default function ExternalLinksMenu() {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const open = hovered || pinned

  const close = () => {
    setHovered(false)
    setPinned(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHovered(false)
        setPinned(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="fixed right-0 bottom-24 z-50 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2">
      <motion.div
        className="relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.div
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          className="absolute right-0 bottom-full overflow-hidden pb-3"
          initial={false}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="flex flex-col items-end gap-3">
            {links.map(({ href, icon: Icon, iconClassName, label }, i) => (
              <motion.a
                key={label}
                className="dark:bg-blacksection border-stroke bg-background flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium dark:border"
                href={href}
                animate={
                  open
                    ? { opacity: 1, rotate: 0, scale: 1, x: 0 }
                    : { opacity: 0, rotate: 10, scale: 0.6, x: 60 }
                }
                initial={false}
                rel="noopener noreferrer"
                target="_blank"
                transition={{
                  delay: open ? i * 0.05 : 0,
                  type: 'spring',
                  stiffness: 300,
                  damping: 22,
                }}
              >
                <Icon className={`${iconClassName} h-4 w-4`} />
                <span className="whitespace-nowrap">{label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
        <motion.button
          aria-expanded={open}
          aria-label="Links externos"
          className="bg-primary flex h-12 w-12 cursor-pointer items-center justify-center text-white shadow-lg"
          onClick={() => {
            if (pinned) {
              close()
            } else {
              setPinned(true)
            }
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ExternalLink className="h-5 w-5" />
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  )
}
