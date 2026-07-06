import { getCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export const metadata = {
  title: 'Collections | Dvik Jewels',
  description: 'Explore our curated collections of dainty diamond rings.',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container-narrow py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-ink mb-4">
          Collections
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          Discover dainty ring collections curated for the modern minimalist.
        </p>
      </div>
      {categories.length === 0 ? (
        <p className="text-center text-muted py-16">
          No collections available.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  )
}