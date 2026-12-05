import type { ReactNode } from 'react'
import { Outlet, createFileRoute } from '@tanstack/react-router'
import { MainLayout } from '#/components/layout/MainLayout.tsx'

export const Route = createFileRoute('/_main')({
  component: (): ReactNode => (
    <MainLayout>
      <Outlet />
    </MainLayout>
  ),
})
