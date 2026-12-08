import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-mist px-4 py-24 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
        404
      </p>
      <h1 className="mt-4 font-display text-[clamp(2rem,6vw,3.2rem)] font-semibold tracking-[-0.04em] text-ink">
        This page is off the map
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-mute">
        The route you opened is not part of Pecktous. Head back home and keep
        moving money without the noise.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-forest-deep px-5 py-3 text-sm font-semibold text-white"
      >
        Back to Pecktous
      </Link>
    </main>
  );
}
