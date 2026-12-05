import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'

function Home(): ReactNode {
  return <h1>Main Page</h1>
}

export const Route = createFileRoute('/_main/')({ component: Home })
