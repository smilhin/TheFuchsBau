import type { ReactNode } from 'react'
import { Navbar } from '#/components/thefuchsbau-ui/Navbar.tsx'

export function MainLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
        {children}
      </main>
    </div>
  )
}
