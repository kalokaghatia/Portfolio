import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/progetti', label: 'Progetti' },
  { to: '/contatti', label: 'Contatti' },
]

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-10 flex h-[72px] items-center justify-between border-b border-border bg-background px-12">
      <NavLink to="/" className="text-lg font-semibold tracking-tight text-foreground">
        Davide Lazzarini
      </NavLink>
      <div className="flex items-center gap-9">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              `text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  )
}
