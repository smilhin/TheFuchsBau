import type { ReactNode } from 'react'
import { Navbar } from '#/components/thefuchsbau-ui/Navbar.tsx'
import { LanguageProvider } from '#/lib/LanguageContext.tsx'

export function MainLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-3 py-4 sm:px-6 sm:py-6">
          {children}
        </main>
      </div>
    </LanguageProvider>
  )
}
