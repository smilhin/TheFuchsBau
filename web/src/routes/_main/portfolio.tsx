import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'

function Portfolio(): ReactNode {
  return <h1 className="text-2xl font-bold">Portfolio</h1>
}

export const Route = createFileRoute('/_main/portfolio')({
  component: Portfolio,
})
