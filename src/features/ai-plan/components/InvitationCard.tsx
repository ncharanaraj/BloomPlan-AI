import { useState } from 'react'
import { Copy, Check, Share2, MailOpen, CalendarDays, MapPin } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PetalField } from '@/components/shared/PetalField'
import { getEventCategoryIcon } from '@/lib/category-icons'
import type { EventSummary } from '@/types'

interface InvitationCardProps {
  invitation: { headline: string; message: string }
  summary: EventSummary
  planId: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function InvitationCard({ invitation, summary, planId }: InvitationCardProps) {
  const [copied, setCopied] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const CategoryIcon = getEventCategoryIcon(summary.category)
  const fullText = `${invitation.headline}\n\n${invitation.message}\n\n${formatDate(summary.date)} \u00b7 ${summary.city}`

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard permissions can fail silently; the text remains visible
      // for the user to select manually.
    }
  }

  async function handleShare() {
    const inviteUrl = `${window.location.origin}/invite/${planId}`
    try {
      await navigator.clipboard.writeText(inviteUrl)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 1800)
    } catch {
      // Clipboard permissions can fail silently; the link stays visible in
      // the address bar for the user to copy manually.
    }
  }

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Invitation</CardTitle>
        <CardDescription>A draft ready to send as-is or tweak first</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-bg via-surface to-primary/[0.05] px-6 py-8 text-center">
          <PetalField variant="subtle" className="opacity-30" />
          <CategoryIcon
            className="absolute -top-7 -right-9 h-36 w-36 rotate-12 text-primary/[0.09]"
            strokeWidth={1}
            aria-hidden="true"
          />
          <CategoryIcon
            className="absolute -bottom-9 -left-7 h-28 w-28 -rotate-12 text-primary/[0.07]"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-surface text-primary shadow-[var(--shadow-soft)]">
              <MailOpen className="h-4.5 w-4.5" />
            </span>

            <p className="mt-4 text-xs font-medium tracking-[0.2em] text-primary uppercase">
              You're invited
            </p>

            <h3 className="mt-3 max-w-xs font-display text-2xl font-medium text-ink italic">
              {invitation.headline}
            </h3>

            <div className="my-4 h-px w-12 bg-border" aria-hidden="true" />

            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {invitation.message}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                {formatDate(summary.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {summary.city}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button variant="outline" className="flex-1" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#0F7A5C]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy
              </>
            )}
          </Button>
          <Button variant="primary" className="flex-1" onClick={handleShare}>
            {linkCopied ? (
              <>
                <Check className="h-4 w-4" />
                Link copied
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                Share
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
