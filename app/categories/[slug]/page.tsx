// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCategory, getRingsByCategory } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import RingGrid from '@/components/RingGrid'

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const rings = await getRingsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const banner = category.metadata?.banner_image

  return (
    <div>
      {banner && (
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={`${banner.imgix_url}?w=2400&h=640&fit=crop&auto=format,compress`}
            alt={name}
            width={1200}
            height={320}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold text-white mb-3">
                {name}
              </h1>
              {description && (
                <p className="text-white/85 max-w-2xl mx-auto">{description}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="container-narrow py-16">
        {!banner && (
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-semibold text-ink mb-4">
              {name}
            </h1>
            {description && (
              <p className="text-muted max-w-2xl mx-auto">{description}</p>
            )}
          </div>
        )}
        <RingGrid rings={rings} />
      </div>
    </div>
  )
}