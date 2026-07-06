import { getRings } from '@/lib/cosmic'
import RingGrid from '@/components/RingGrid'

export const metadata = {
  title: 'All Rings | Dvik Jewels',
  description: 'Browse our full collection of dainty lab-grown diamond rings.',
}

export default async function RingsPage() {
  const rings = await getRings()

  return (
    <div className="container-narrow py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-ink mb-4">
          Dainty Rings
        </h1>
        <p className="text-muted max-w-2xl mx-auto leading-relaxed">
          Specifically crafted for the modern minimalist who values subtle,
          lightweight designs. Each ring highlights a delicate center stone
          within a clean, balanced structure.
        </p>
      </div>
      <RingGrid rings={rings} />
    </div>
  )
}