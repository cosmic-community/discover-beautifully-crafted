import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-blush">
      <div className="container-narrow flex items-center justify-between h-20">
        <Link href="/" className="flex flex-col items-start leading-none">
          <span className="font-serif text-2xl font-semibold text-ink tracking-wide">
            Dvik Jewels
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
            Dainty Rings
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-muted hover:text-gold transition-colors">
            Home
          </Link>
          <Link
            href="/rings"
            className="text-muted hover:text-gold transition-colors"
          >
            Rings
          </Link>
          <Link
            href="/categories"
            className="text-muted hover:text-gold transition-colors"
          >
            Collections
          </Link>
          <Link
            href="/faqs"
            className="text-muted hover:text-gold transition-colors"
          >
            FAQs
          </Link>
        </nav>
      </div>
    </header>
  )
}