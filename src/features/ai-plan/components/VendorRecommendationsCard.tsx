import { useState } from 'react'
import { Star, Sparkles, Store, MapPin, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CategoryPatternBanner } from '@/components/shared/CategoryPatternBanner'
import { VendorDetailsDialog } from '@/features/ai-plan/components/VendorDetailsDialog'
import { getVendorCategoryIcon } from '@/lib/category-icons'
import type { VendorRecommendation } from '@/types'

function formatCurrency(amount: number) {
  return `\u20b9${amount.toLocaleString('en-IN')}`
}

export function VendorRecommendationsCard({
  vendors,
}: {
  vendors: VendorRecommendation[]
}) {
  const [selected, setSelected] = useState<VendorRecommendation | null>(null)
  const [open, setOpen] = useState(false)

  function openVendor(vendor: VendorRecommendation) {
    setSelected(vendor)
    setOpen(true)
  }

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle>Vendor recommendations</CardTitle>
          <CardDescription>Matched to your city, guest count, and budget</CardDescription>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Store className="h-4.5 w-4.5" />
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {vendors.map((vendor) => (
          <button
            key={vendor.id}
            type="button"
            onClick={() => openVendor(vendor)}
            className="focus-ring group flex flex-col overflow-hidden rounded-2xl border border-border-soft bg-bg text-left transition-colors hover:border-primary/25"
          >
            <div className="relative h-28 w-full shrink-0 overflow-hidden">
              <CategoryPatternBanner
                icon={getVendorCategoryIcon(vendor.category)}
                gradient={vendor.image}
                className="h-full w-full transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
                <Badge variant="outline" className="border-white/40 bg-white/15 text-white backdrop-blur">
                  {vendor.category}
                </Badge>
                <div className="flex items-center gap-1 rounded-full bg-surface/95 px-2 py-1 text-xs font-semibold text-ink shadow-[var(--shadow-soft)] backdrop-blur">
                  <Star className="h-3 w-3 fill-amber text-amber" />
                  {vendor.rating.toFixed(1)}
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{vendor.name}</p>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 translate-y-1 text-muted-soft opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted">
                  {formatCurrency(vendor.estimatedCost)}
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-xs text-muted-soft">
                <MapPin className="h-3 w-3" />
                {vendor.address}
              </p>

              <div className="mt-3 flex items-start gap-1.5 rounded-xl bg-primary/[0.05] p-2.5 text-xs leading-relaxed text-ink-soft">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                {vendor.reason}
              </div>
            </div>
          </button>
        ))}
      </CardContent>

      <VendorDetailsDialog vendor={selected} open={open} onOpenChange={setOpen} />
    </Card>
  )
}
