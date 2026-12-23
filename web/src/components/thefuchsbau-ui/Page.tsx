import type { ReactNode } from 'react'
import { useId } from 'react'

/**
 * The shared page grid. Headers and sections use it, so titles sit in the left
 * rail and content starts on the same vertical line on every page.
 */
export const pageGrid = 'grid gap-x-12 gap-y-6 lg:grid-cols-[14rem_1fr]'

export function PageHeader({
  title,
  intro,
  actions,
  aside,
}: {
  title: string
  intro: string
  actions: ReactNode
  aside?: ReactNode
}): ReactNode {
  return (
    <header className="relative border-b border-border pt-12 sm:pt-20">
      <div className="max-w-2xl pb-10 sm:pb-12">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
      </div>
      {aside}
    </header>
  )
}

export function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}): ReactNode {
  const id = useId()
  return (
    <section
      aria-labelledby={id}
      className={`${pageGrid} border-b border-border py-10 last:border-b-0 sm:py-14`}
    >
      <div>
        <h2 className="text-lg font-semibold tracking-tight" id={id}>
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

/** Label/value rows separated by hairlines. */
export function FactList({
  items,
}: {
  items: { label: string; value: ReactNode }[]
}): ReactNode {
  return (
    <dl className="divide-y divide-border">
      {items.map((item) => (
        <div
          className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
          key={item.label}
        >
          <dt className="text-sm font-medium leading-6">{item.label}</dt>
          <dd className="text-sm leading-6 text-muted-foreground">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
