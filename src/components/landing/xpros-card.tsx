import { cn } from "@/lib/utils";
import { WireGlobe } from "./wire-globe";

type ZoctraCardProps = {
  className?: string;
  tone?: "lilac" | "forest" | "black";
  compact?: boolean;
  showMeta?: boolean;
};

export function ZoctraCard({
  className,
  tone = "lilac",
  compact = false,
  showMeta = true,
}: ZoctraCardProps) {
  const isLilac = tone === "lilac";
  const isForest = tone === "forest";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.1rem]",
        compact ? "h-[132px] w-[220px]" : "h-[230px] w-[370px]",
        isLilac && "bg-lilac text-ink",
        isForest && "bg-forest text-white",
        tone === "black" && "bg-ink text-white",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 opacity-30",
          isLilac || isForest
            ? "bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.7),transparent_40%)]"
            : "bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.18),transparent_40%)]",
        )}
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <p
            className={cn(
              "font-display font-semibold tracking-tight",
              compact ? "text-lg" : "text-[1.55rem]",
            )}
          >
            ZOCTRA
          </p>
          {showMeta ? (
            <div
              className={cn(
                "mt-1 size-5",
                isLilac ? "text-ink/70" : "text-white/70",
              )}
              aria-hidden
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-full">
                <path
                  d="M7 10.5c0-1.2.7-2.2 1.8-2.7M17 10.5c0-1.2-.7-2.2-1.8-2.7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M6 14.5c1.8 2.2 4.2 3.4 6 3.4s4.2-1.2 6-3.4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ) : null}
        </div>

        <div className="flex items-end justify-between gap-3">
          <div
            className={cn(
              "rounded-[6px]",
              compact ? "h-7 w-10" : "h-9 w-12",
              isLilac
                ? "bg-gradient-to-br from-[#f7f3ea] via-[#d2c7b2] to-[#8d8374]"
                : "bg-gradient-to-br from-[#d8d3c8] via-[#9a9183] to-[#5a544b]",
            )}
          />
          <div
            className={cn(
              "shrink-0",
              compact ? "size-14" : "size-[5.5rem]",
              isLilac ? "text-ink" : "text-white",
            )}
          >
            <WireGlobe />
          </div>
        </div>
      </div>
    </div>
  );
}

/** @deprecated Use ZoctraCard */
export const XprosCard = ZoctraCard;
