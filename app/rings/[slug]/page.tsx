// app/rings/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getRing } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import RingGallery from '@/components/RingGallery'

export default async function RingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const ring = await getRing(slug)

  if (!ring) {
    notFound()
  }

  const name = getMetafieldValue(ring.metadata?.product_name) || ring.title
  const description = getMetafieldValue(ring.metadata?.description)
  const onSale = ring.metadata?.on_sale
  const regularPrice = ring.metadata?.regular_price
  const salePrice = ring.metadata?.sale_price
  const discountLabel = getMetafieldValue(ring.metadata?.discount_label)
  const diamondCut = getMetafieldValue(ring.metadata?.diamond_cut)
  const metalOptions = getMetafieldValue(ring.metadata?.metal_options)
  const clarity = getMetafieldValue(ring.metadata?.diamond_color_clarity)
  const productUrl = getMetafieldValue(ring.metadata?.product_url)
  const category = ring.metadata?.category

  const mainImage = ring.metadata?.product_image
  const gallery = ring.metadata?.gallery || []

  return (
    <div className="container-narrow py-12">
      <nav className="text-sm text-muted mb-8">
        <Link href="/rings" className="hover:text-gold transition-colors">
          Rings
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <RingGallery mainImage={mainImage} gallery={gallery} alt={name} />

        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-xs uppercase tracking-widest text-gold hover:text-gold-dark"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mt-3 mb-4">
            {name}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            {onSale && salePrice ? (
              <>
                <span className="text-2xl font-semibold text-gold">
                  ${salePrice.toFixed(2)}
                </span>
                {regularPrice && (
                  <span className="text-lg text-muted line-through">
                    ${regularPrice.toFixed(2)}
                  </span>
                )}
                {discountLabel && (
                  <span className="bg-gold text-white text-xs font-medium px-3 py-1 rounded-full">
                    {discountLabel}
                  </span>
                )}
              </>
            ) : (
              regularPrice && (
                <span className="text-2xl font-semibold text-ink">
                  ${regularPrice.toFixed(2)}
                </span>
              )
            )}
          </div>

          {description && (
            <p className="text-muted leading-relaxed mb-8">{description}</p>
          )}

          <dl className="space-y-4 border-t border-blush pt-6">
            {diamondCut && (
              <div className="flex gap-4">
                <dt className="w-40 text-sm font-medium text-ink">
                  Diamond Cut
                </dt>
                <dd className="text-muted text-sm">{diamondCut}</dd>
              </div>
            )}
            {metalOptions && (
              <div className="flex gap-4">
                <dt className="w-40 text-sm font-medium text-ink">
                  Metal Options
                </dt>
                <dd className="text-muted text-sm">{metalOptions}</dd>
              </div>
            )}
            {clarity && (
              <div className="flex gap-4">
                <dt className="w-40 text-sm font-medium text-ink">
                  Color & Clarity
                </dt>
                <dd className="text-muted text-sm">{clarity}</dd>
              </div>
            )}
          </dl>

          {productUrl && (
            <a
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              Shop This Ring
            </a>
          )}
        </div>
      </div>
    </div>
  )
}