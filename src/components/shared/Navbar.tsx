import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/shared/Logo'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-0">
      <div className="mx-auto mt-4 max-w-6xl rounded-2xl border border-border/70 bg-surface/70 shadow-[var(--shadow-soft)] backdrop-blur-xl">
        <div className="flex items-center justify-between px-5 py-3">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link to="/create">Start planning</Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="animate-bloom-in flex flex-col gap-1 border-t border-border/70 px-5 pt-3 pb-4 md:hidden">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-lg px-2 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-bg hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border/70 pt-3">
              <Button variant="ghost" size="sm" className="w-full justify-center" asChild>
                <Link to="/login" onClick={() => setOpen(false)}>
                  Sign in
                </Link>
              </Button>
              <Button variant="primary" size="sm" className="w-full justify-center" asChild>
                <Link to="/create" onClick={() => setOpen(false)}>
                  Start planning
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
