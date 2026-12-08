const items = [
  "Open a Pecktous card",
  "Download the app",
  "Explore products",
  "Start with credit",
  "See every card",
];

type MarqueeProps = {
  separator?: "dot" | "ring";
};

export function Marquee({ separator = "dot" }: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-forest/10 bg-white">
      <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap px-4 py-3 text-[13px] font-medium text-ink">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-6">
            <span>{item}</span>
            <span
              aria-hidden
              className={
                separator === "dot"
                  ? "inline-block size-1.5 rounded-full bg-forest-deep"
                  : "inline-block size-1.5 rounded-full border border-forest-deep"
              }
            />
          </span>
        ))}
      </div>
    </div>
  );
}
