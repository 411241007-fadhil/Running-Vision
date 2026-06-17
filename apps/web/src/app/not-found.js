import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-shell grid min-h-[65vh] place-items-center py-24 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">404</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight">Page not found</h1>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 font-bold text-white">Back to Home</Link>
      </div>
    </section>
  );
}
