import { useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutGrid, Sparkles, Settings, HelpCircle, LogOut, Menu, X } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth } from '@/context/AuthContext'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutGrid },
  { label: 'Create event', to: '/create', icon: Sparkles },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile top bar — the sidebar below is hidden under lg, so this is the
          only navigation surface on phones/tablets. */}
      <div className="sticky top-0 z-40 border-b border-border bg-surface/90 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="animate-bloom-in mt-3 flex flex-col gap-1 border-t border-border pt-3">
            {navItems.map((item) => {
              const active = location.pathname === item.to
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-primary/10 to-rose/10 text-primary'
                      : 'text-ink-soft hover:bg-bg'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  {item.label}
                </Link>
              )
            })}
            <div className="mt-2 flex items-center gap-3 rounded-xl border-t border-border px-3 py-2.5 pt-4">
              <Avatar>
                <AvatarFallback>{initials(user?.name ?? 'G')}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">
                  {user?.name ?? 'Guest'}
                </p>
                <p className="truncate text-xs text-muted">
                  {user?.isGuest ? 'Guest session' : user?.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                className="focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-soft transition-colors hover:bg-rose/10 hover:text-[#C8365F]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-60 shrink-0 flex-col rounded-3xl border border-border bg-surface p-4 shadow-[var(--shadow-soft)] lg:flex">
          <div className="px-2 py-2">
            <Logo />
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.to
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-primary/10 to-rose/10 text-primary'
                      : 'text-ink-soft hover:bg-bg'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex flex-col gap-1 border-t border-border pt-4">
            <a className="focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-bg">
              <Settings className="h-4.5 w-4.5" />
              Settings
            </a>
            <a className="focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-bg">
              <HelpCircle className="h-4.5 w-4.5" />
              Help
            </a>
            <div className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2">
              <Avatar>
                <AvatarFallback>{initials(user?.name ?? 'G')}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">
                  {user?.name ?? 'Guest'}
                </p>
                <p className="truncate text-xs text-muted">
                  {user?.isGuest ? 'Guest session' : user?.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                title="Log out"
                className="focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-soft transition-colors hover:bg-rose/10 hover:text-[#C8365F]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-16">{children}</main>
      </div>
    </div>
  )
}
