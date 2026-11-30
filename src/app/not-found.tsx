import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-page py-24 md:py-32">
      <h1 className="text-h2">This page doesn&apos;t exist</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        The link may be out of date. Go back to the portfolio, or search for what you were looking for.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-primary">
          Go to portfolio
        </Link>
        <Link href="/search" className="btn btn-secondary">
          Search the site
        </Link>
      </div>
    </div>
  )
}
