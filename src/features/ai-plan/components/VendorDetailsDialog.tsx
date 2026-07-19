import {
  Star,
  MapPin,
  Phone,
  Globe,
  Clock,
  BadgeCheck,
  CalendarCheck,
  TrendingUp,
  Sparkles,
  Repeat2,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CategoryPatternBanner } from '@/components/shared/CategoryPatternBanner'
import { getVendorCategoryIcon } from '@/lib/category-icons'
import type { VendorRecommendation } from '@/types'

function formatCurrency(amount: number) {
  return `\u20b9${amount.toLocaleString('en-IN')}`
}

function formatReviewDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

const availabilityStyle = {
  available: { label: 'Available on your date', variant: 'mint' as const },
  limited: { label: 'Limited availability', variant: 'amber' as const },
  booked: { label: 'Fully booked', variant: 'outline' as const },
}

const performanceStats = (vendor: VendorRecommendation) => [
  { icon: CalendarCheck, label: 'Events completed', value: `${vendor.eventsCompleted}+` },
  { icon: TrendingUp, label: 'On-time rate', value: `${vendor.onTimeRate}%` },
  { icon: Repeat2, label: 'Repeat clients', value: `${vendor.repeatClientRate}%` },
  { icon: Clock, label: 'Response time', value: vendor.responseTime },
]

interface VendorDetailsDialogProps {
  vendor: VendorRecommendation | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function VendorDetailsDialog({ vendor, open, onOpenChange }: VendorDetailsDialogProps) {
  if (!vendor) return null

  const availability = availabilityStyle[vendor.availability]
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${vendor.lng - 0.012}%2C${
    vendor.lat - 0.01
  }%2C${vendor.lng + 0.012}%2C${vendor.lat + 0.01}&layer=mapnik&marker=${vendor.lat}%2C${vendor.lng}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        {/* Category hero */}
        <div className="relative h-40 w-full overflow-hidden rounded-t-3xl sm:h-48">
          <CategoryPatternBanner
            icon={getVendorCategoryIcon(vendor.category)}
            gradient={vendor.image}
            size="lg"
            className="h-full w-full"
          />
        </div>

        <div className="p-6 sm:p-8">
          <DialogHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{vendor.category}</Badge>
              <Badge variant={availability.variant}>{availability.label}</Badge>
              {vendor.verified && (
                <Badge variant="primary">
                  <BadgeCheck className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            <DialogTitle className="mt-2 text-2xl">{vendor.name}</DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1 font-medium text-ink">
                <Star className="h-3.5 w-3.5 fill-amber text-amber" />
                {vendor.rating.toFixed(1)}
                <span className="font-normal text-muted">({vendor.reviewCount} reviews)</span>
              </span>
              <span>{formatCurrency(vendor.estimatedCost)} estimated</span>
              <span>{vendor.yearsActive}+ years in business</span>
            </DialogDescription>
          </DialogHeader>

          {/* Why AI recommended */}
          <div className="mt-5 flex items-start gap-2 rounded-2xl bg-primary/[0.05] p-3.5 text-sm leading-relaxed text-ink-soft">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            {vendor.reason}
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {vendor.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-bg px-2.5 py-1 text-xs font-medium text-muted-soft"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Address + map */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-soft">
                <MapPin className="h-3.5 w-3.5" />
                Location
              </p>
              <p className="text-sm font-medium text-ink">{vendor.address}</p>
              <div className="mt-2 overflow-hidden rounded-2xl border border-border-soft">
                <iframe
                  title={`Map showing ${vendor.name}'s location`}
                  src={mapSrc}
                  className="h-40 w-full"
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-soft">
                Contact
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${vendor.phone.replace(/\s+/g, '')}`}
                  className="focus-ring flex items-center gap-2.5 rounded-xl border border-border-soft bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/25"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {vendor.phone}
                </a>
                <a
                  href={`https://${vendor.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring flex items-center gap-2.5 rounded-xl border border-border-soft bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/25"
                >
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="truncate">{vendor.website}</span>
                </a>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="primary" className="flex-1" asChild>
                  <a href={`tel:${vendor.phone.replace(/\s+/g, '')}`}>
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <a href={`https://${vendor.website}`} target="_blank" rel="noreferrer">
                    <Globe className="h-4 w-4" />
                    Website
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Performance */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-medium uppercase tracking-wide text-muted-soft">
              Performance
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {performanceStats(vendor).map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="rounded-2xl border border-border-soft bg-bg p-3.5">
                    <Icon className="h-4 w-4 text-primary" />
                    <p className="mt-2 truncate text-sm font-semibold text-ink" title={stat.value}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-soft">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-medium uppercase tracking-wide text-muted-soft">
              Recent reviews
            </p>
            <div className="flex flex-col gap-2.5">
              {vendor.reviews.map((review) => (
                <div key={review.id} className="rounded-2xl border border-border-soft p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{review.author}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                      <Star className="h-3 w-3 fill-amber text-amber" />
                      {review.rating}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{review.comment}</p>
                  <p className="mt-1.5 text-xs text-muted-soft">{formatReviewDate(review.date)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
