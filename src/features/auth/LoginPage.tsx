import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, type Location } from 'react-router-dom'
import { Sparkles, ArrowRight, User } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/shared/Logo'
import { PetalField } from '@/components/shared/PetalField'
import { useAuth } from '@/context/AuthContext'

export function LoginPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, continueAsGuest } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: Location })?.from?.pathname ?? '/dashboard'

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    login(name || email.split('@')[0] || 'Planner', email)
    navigate(from, { replace: true })
  }

  function handleGuest() {
    continueAsGuest()
    navigate(from, { replace: true })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-4 py-10">
      <PetalField />

      <div className="relative w-full max-w-md">
        <div className="animate-bloom-in mb-8 flex justify-center">
          <Link to="/" className="focus-ring rounded-lg">
            <Logo />
          </Link>
        </div>

        <Card className="animate-bloom-in shadow-[var(--shadow-lifted)]" style={{ animationDelay: '0.05s' }}>
          <CardContent className="p-7 sm:p-9">
            <div className="text-center">
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <h1 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink">
                Welcome back
              </h1>
              <p className="mt-1.5 text-sm text-muted">
                Sign in to pick up your events, or jump straight in as a guest.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3.5">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Name
                </label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Charan"
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
                Sign in <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium uppercase tracking-wide text-muted-soft">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <Button variant="outline" size="lg" className="w-full" onClick={handleGuest}>
              <User className="h-4 w-4" />
              Continue as guest
            </Button>

            <p className="mt-6 text-center text-xs text-muted-soft">
              This is a demo — any name and email will sign you in. No account
              is actually created.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
