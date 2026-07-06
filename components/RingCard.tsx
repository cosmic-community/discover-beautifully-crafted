import Link from 'next/link'
import { Ring } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface RingCardProps {
  ring: Ring
}

export default function RingCard({ ring }: RingCardProps) {
  const name = getMetafieldValue(ring.metadata?.product_name) || ring.title
  const image = ring.metadata?.product_image
  const onSale = ring.metadata?.on_sale
  const regularPrice = ring.metadata?.regular_price
  const salePrice = ring.metadata?.sale_price
  const discountLabel = getMetafieldValue(ring.metadata?.discount_label)

  return (
    <Link
      href={`/rings/${ring.slug}`}
      className="group block bg-white rounded-lg overflow-hidden border border-blush hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative aspect-square bg-blush overflow-hidden">
        {image && (
          <img
            src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {onSale && discountLabel && (
          <span className="absolute top-3 left-3 bg-gold text-white text-xs font-medium px-3 py-1 rounded-full">
            {discountLabel}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg text-ink leading-snug mb-2 group-hover:text-gold transition-colors">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          {onSale && salePrice ? (
            <>
              <span className="text-gold font-semibold">
                ${salePrice.toFixed(2)}
              </span>
              {regularPrice && (
                <span className="text-muted line-through text-sm">
                  ${regularPrice.toFixed(2)}
                </span>
              )}
            </>
          ) : (
            regularPrice && (
              <span className="text-ink font-semibold">
                ${regularPrice.toFixed(2)}
              </span>
            )
          )}
        </div>
      </div>
    </Link>
  )
}