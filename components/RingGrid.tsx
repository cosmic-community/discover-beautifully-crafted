import { Ring } from '@/types'
import RingCard from '@/components/RingCard'

interface RingGridProps {
  rings: Ring[]
}

export default function RingGrid({ rings }: RingGridProps) {
  if (!rings || rings.length === 0) {
    return (
      <p className="text-center text-muted py-16">
        No rings available at the moment.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {rings.map((ring) => (
        <RingCard key={ring.id} ring={ring} />
      ))}
    </div>
  )
}