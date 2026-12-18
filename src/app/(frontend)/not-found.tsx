import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="heading-xl mt-3">This page could not be found.</h1>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  )
}
