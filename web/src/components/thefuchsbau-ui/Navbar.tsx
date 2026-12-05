import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '#/components/ui/navigation-menu'
import { ThemeToggle } from '#/components/thefuchsbau-ui/ThemeToggle.tsx'

type NavLink = { label: string; to: LinkProps['to'] }
type NavGroup = { label: string; children: NavLink[] }

const links: (NavLink | NavGroup)[] = [
  { to: '/', label: 'Home' },
  {
    label: 'Sections',
    children: [{ label: 'Portfolio', to: '/portfolio' }],
  },
]

export function Navbar() {
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-2">
        <NavigationMenu>
          <NavigationMenuList>
            {links.map((item) => (
              <NavigationMenuItem key={item.label}>
                {'children' in item ? (
                  <>
                    <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-48 gap-1">
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <NavigationMenuLink
                              closeOnClick
                              render={<Link to={child.to} />}
                            >
                              {child.label}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    className={navigationMenuTriggerStyle()}
                    render={
                      <Link
                        to={item.to}
                        activeProps={{ className: 'text-primary' }}
                      />
                    }
                  >
                    {item.label}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <ThemeToggle />
      </div>
    </header>
  )
}
