import type { ReactNode } from 'react'
import { useLanguage } from '#/lib/LanguageContext.tsx'

const linkClass =
  'rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring'

export function SiteFooter(): ReactNode {
  const { language } = useLanguage()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-muted-foreground">
          Danyil Smilhin · Coburg,{' '}
          {language === 'de' ? 'Deutschland' : 'Germany'}
        </p>
        <div className="flex gap-6">
          <a className={linkClass} href="mailto:smilhindanyil@gmail.com">
            {language === 'de' ? 'E-Mail' : 'Email'}
          </a>
          <a
            className={linkClass}
            href="https://github.com/smilhin"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
