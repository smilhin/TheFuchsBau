import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '#/components/ui/navigation-menu'
import { ThemeToggle } from '#/components/thefuchsbau-ui/ThemeToggle.tsx'
import { useLanguage } from '#/lib/LanguageContext.tsx'

export function Navbar() {
  const { language, toggleLanguage } = useLanguage()
  const links = [
    { label: language === 'de' ? 'Startseite' : 'Home', to: '/' as const },
    { label: 'Portfolio', to: '/portfolio' as const },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-3">
        <Link
          aria-label={
            language === 'de'
              ? 'Danyil Smilhin, Startseite'
              : 'Danyil Smilhin, home'
          }
          className="group flex shrink-0 items-center gap-2 sm:gap-3"
          to="/"
        >
          <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-xs font-bold tracking-tight text-white shadow-sm shadow-orange-950/30 transition-transform group-hover:-rotate-3 sm:size-9">
            DS
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-4 tracking-tight">
              Danyil Smilhin
            </span>
            <span className="mt-1 block font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
              {language === 'de'
                ? 'INFORMATIK · COBURG'
                : 'INFORMATICS · COBURG'}
            </span>
          </span>
        </Link>

        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5 rounded-xl border border-border bg-card/70 p-0.5 sm:gap-1 sm:p-1">
              {links.map((item) => (
                <NavigationMenuItem key={item.to}>
                  <NavigationMenuLink
                    className="rounded-lg px-2.5 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground data-[active]:bg-muted data-[active]:text-primary sm:px-4 sm:text-sm"
                    render={
                      <Link
                        activeProps={{ 'data-active': true }}
                        to={item.to}
                      />
                    }
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <Button
            aria-label={
              language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'
            }
            className="h-8 min-w-9 px-2 font-mono text-xs sm:h-9 sm:px-2.5"
            onClick={toggleLanguage}
            size="sm"
            variant="outline"
          >
            {language === 'de' ? 'EN' : 'DE'}
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
