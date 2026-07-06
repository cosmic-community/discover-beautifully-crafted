import Link from 'next/link'
import { getRings, getCategories } from '@/lib/cosmic'
import RingGrid from '@/components/RingGrid'
import CategoryCard from '@/components/CategoryCard'

export default async function HomePage() {
  const [rings, categories] = await Promise.all([
    getRings(),
    getCategories(),
  ])

  const featuredRings = rings.slice(0, 8)

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
          <img
            src="https://imgix.cosmicjs.com/be2a5800-791b-11f1-ab3f-cf5a5b186ac5-autopilot-Dainty_Rings_fa4ab967-71d4-461a-a521-588f30b60dd1-webp-1783329548623.jpeg?w=2400&h=1200&fit=crop&auto=format,compress"
            alt="Dainty Engagement Rings"
            width={1200}
            height={600}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-narrow">
              <div className="max-w-xl text-white">
                <p className="uppercase tracking-[0.3em] text-sm text-gold-light mb-4">
                  Minimalist · Lab-Grown · Sustainable
                </p>
                <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6">
                  Dainty Engagement Rings
                </h1>
                <p className="text-lg text-white/85 mb-8 leading-relaxed">
                  Beautifully crafted for those who appreciate minimalist style
                  and everyday comfort. IGI-certified lab-grown diamonds set in
                  fine gold and platinum.
                </p>
                <Link
                  href="/rings"
                  className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
                >
                  Shop the Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      {categories.length > 0 && (
        <section className="container-narrow py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-3">
              Shop by Collection
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Explore our curated collections of dainty diamond rings.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Rings */}
      <section className="bg-blush/40 py-20">
        <div className="container-narrow">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-3">
                Featured Rings
              </h2>
              <p className="text-muted">
                Handpicked designs for effortless elegance.
              </p>
            </div>
            <Link
              href="/rings"
              className="hidden sm:inline-block text-gold hover:text-gold-dark font-medium transition-colors"
            >
              View all →
            </Link>
          </div>
          <RingGrid rings={featuredRings} />
        </div>
      </section>

      {/* Value props */}
      <section className="container-narrow py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-3xl mb-3">💎</div>
            <h3 className="font-serif text-xl mb-2">IGI-Certified Diamonds</h3>
            <p className="text-muted text-sm leading-relaxed">
              Lab-grown diamonds in EF color and VS clarity for exceptional
              brilliance.
            </p>
          </div>
          <div className="p-6">
            <div className="text-3xl mb-3">🌿</div>
            <h3 className="font-serif text-xl mb-2">Sustainable Luxury</h3>
            <p className="text-muted text-sm leading-relaxed">
              Ethically crafted with premium materials at exceptional value.
            </p>
          </div>
          <div className="p-6">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="font-serif text-xl mb-2">Fully Customizable</h3>
            <p className="text-muted text-sm leading-relaxed">
              Choose your metal, diamond shape, and band style to match your
              love story.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}