import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-narrow py-32 text-center">
      <div className="text-5xl mb-6">💍</div>
      <h1 className="text-4xl font-semibold text-ink mb-4">Page Not Found</h1>
      <p className="text-muted mb-8">
        We couldn't find the page you were looking for.
      </p>
      <Link
        href="/"
        className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
      >
        Return Home
      </Link>
    </div>
  )
}