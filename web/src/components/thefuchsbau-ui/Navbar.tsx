import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '#/components/ui/navigation-menu'
import { useLanguage } from '#/lib/LanguageContext.tsx'

export function Navbar() {
  const { language, toggleLanguage } = useLanguage()
  const links = [
    { label: language === 'de' ? 'Startseite' : 'Home', to: '/' as const },
    {
      label: language === 'de' ? 'Über mich' : 'About me',
      to: '/aboutme' as const,
    },
    { label: 'Portfolio', to: '/portfolio' as const },
  ]

  return (
    <header className="sticky top-0 z-100 border-b border-border bg-background">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          aria-label={
            language === 'de'
              ? 'Danyil Smilhin, Startseite'
              : 'Danyil Smilhin, home'
          }
          className="flex shrink-0 items-center gap-3 rounded-md max-[359px]:hidden focus-visible:outline-2 focus-visible:outline-ring"
          to="/"
        >
          <img alt="" className="size-8 rounded-md" src="/favicon.png" />
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            Danyil Smilhin
          </span>
        </Link>

        <div className="flex h-full min-w-0 items-center gap-2 sm:gap-6">
          <NavigationMenu className="h-full">
            <NavigationMenuList className="h-full gap-0 sm:gap-2">
              {links.map((item) => (
                <NavigationMenuItem className="h-full" key={item.to}>
                  <NavigationMenuLink
                    className="h-full rounded-none border-y-2 border-transparent px-1.5 text-[13px] whitespace-nowrap text-muted-foreground hover:bg-transparent hover:text-foreground focus:bg-transparent data-active:border-b-primary data-active:bg-transparent data-active:text-foreground data-active:hover:bg-transparent data-active:focus:bg-transparent sm:px-3 sm:text-sm"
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
            className="min-w-9 font-mono text-xs"
            onClick={toggleLanguage}
            variant="outline"
          >
            {language === 'de' ? 'EN' : 'DE'}
          </Button>
        </div>
      </div>
    </header>
  )
}
