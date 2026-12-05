import { Link } from '@tanstack/react-router'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '#/components/ui/navigation-menu'
import { ThemeToggle } from '#/components/thefuchsbau-ui/ThemeToggle.tsx'

const links = [
  { label: 'Home', to: '/' as const },
  { label: 'Portfolio', to: '/portfolio' as const },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3">
        <Link aria-label="Danyil Smilhin, home" className="group flex items-center gap-3" to="/">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-xs font-bold tracking-tight text-white shadow-sm shadow-orange-950/30 transition-transform group-hover:-rotate-3">
            DS
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-4 tracking-tight">Danyil Smilhin</span>
            <span className="mt-1 block font-mono text-[10px] tracking-[0.16em] text-muted-foreground">INFORMATICS · COBURG</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <NavigationMenu>
            <NavigationMenuList className="gap-1 rounded-xl border border-border bg-card/70 p-1">
              {links.map((item) => (
                <NavigationMenuItem key={item.to}>
                  <NavigationMenuLink
                    className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active]:bg-muted data-[active]:text-primary"
                    render={<Link activeProps={{ 'data-active': true }} to={item.to} />}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <span className="mx-1 h-6 w-px bg-border" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
