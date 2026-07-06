import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="container-narrow py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-serif text-2xl mb-3">Dvik Jewels</h3>
          <p className="text-sm text-cream/70 leading-relaxed">
            Dainty lab-grown diamond engagement rings crafted with modern
            craftsmanship, sustainable luxury, and exceptional value for every
            love story.
          </p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gold-light mb-4">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>
              <Link href="/rings" className="hover:text-gold-light transition-colors">
                All Rings
              </Link>
            </li>
            <li>
              <Link
                href="/categories"
                className="hover:text-gold-light transition-colors"
              >
                Collections
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:text-gold-light transition-colors">
                FAQs
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest text-gold-light mb-4">
            Why Dvik Jewels
          </h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>IGI-Certified Lab-Grown Diamonds</li>
            <li>Ethically Sourced Materials</li>
            <li>Customizable Designs</li>
            <li>30-Day Returns</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-narrow py-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Dvik Jewels. Crafted for every love story.
        </div>
      </div>
    </footer>
  )
}