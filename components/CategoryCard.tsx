import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const banner = category.metadata?.banner_image

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative block rounded-lg overflow-hidden aspect-[16/9]"
    >
      {banner ? (
        <img
          src={`${banner.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
          alt={name}
          width={600}
          height={338}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full bg-blush" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="font-serif text-2xl text-white mb-1">{name}</h3>
        {description && (
          <p className="text-white/80 text-sm line-clamp-2 max-w-md">
            {description}
          </p>
        )}
      </div>
    </Link>
  )
}