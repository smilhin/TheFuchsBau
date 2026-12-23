import type { ReactNode } from 'react'
import { Navbar } from '#/components/thefuchsbau-ui/Navbar.tsx'
import { SiteFooter } from '#/components/thefuchsbau-ui/SiteFooter.tsx'
import { LanguageProvider } from '#/lib/LanguageContext.tsx'

export function MainLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
          {children}
        </main>
        <SiteFooter />
      </div>
    </LanguageProvider>
  )
}
