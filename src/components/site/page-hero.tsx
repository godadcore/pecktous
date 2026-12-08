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
    <section className="bg-mist px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
      <div className="mx-auto max-w-[880px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:mt-4">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-mute sm:mt-5 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
