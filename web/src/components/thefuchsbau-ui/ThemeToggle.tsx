import type { ReactNode } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '#/components/ui/button.tsx'

export function ThemeToggle(): ReactNode {
  function toggle(): void {
    const isDark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {}
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Toggle theme"
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
    </Button>
  )
}
