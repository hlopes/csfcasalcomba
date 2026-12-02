'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

import { Button } from '@/components/ui/button'

const subscribe = () => () => {}

export default function ThemeToggler() {
  const { resolvedTheme, setTheme, theme } = useTheme()
  // The theme is only known on the client; render the light label on the server.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  const isDark = mounted && (resolvedTheme ?? theme) === 'dark'

  return (
    <Button
      aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      className="text-ink hover:text-primary min-h-11 min-w-11 cursor-pointer"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      size="icon"
      variant="link"
    >
      <Sun aria-hidden="true" className="hidden dark:block" />
      <Moon aria-hidden="true" className="dark:hidden" />
    </Button>
  )
}
