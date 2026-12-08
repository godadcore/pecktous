export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-mist px-4 pb-10 pt-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[880px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-mute">
          {description}
        </p>
      </div>
    </section>
  );
}
