import { cn } from "@/lib/utils";
import { WireGlobe } from "./wire-globe";

type XprosCardProps = {
  className?: string;
  tone?: "lime" | "black";
  compact?: boolean;
};

export function XprosCard({
  className,
  tone = "lime",
  compact = false,
}: XprosCardProps) {
  const isLime = tone === "lime";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.35rem] shadow-[0_24px_60px_rgba(0,0,0,0.18)]",
        compact ? "h-[148px] w-[240px]" : "h-[210px] w-[340px]",
        isLime ? "bg-pros-lime text-pros-ink" : "bg-pros-ink text-white",
        className,
      )}
    >
      <div className="absolute inset-0 opacity-[0.18]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.55),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(0,0,0,0.08)_100%)]" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className={cn(
                "font-display text-[1.35rem] font-semibold tracking-tight",
                compact && "text-lg",
              )}
            >
              XPROS
            </p>
            <p
              className={cn(
                "mt-1 text-[10px] uppercase tracking-[0.18em]",
                isLime ? "text-black/55" : "text-white/55",
              )}
            >
              Infinite banking
            </p>
          </div>
          <div
            className={cn(
              "rounded-md border px-1.5 py-1 text-[9px] font-medium uppercase tracking-wider",
              isLime
                ? "border-black/20 text-black/70"
                : "border-white/25 text-white/70",
            )}
          >
            Contactless
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="space-y-3">
            <div
              className={cn(
                "h-8 w-11 rounded-md",
                isLime
                  ? "bg-gradient-to-br from-[#f4f1ea] via-[#cfc7b8] to-[#8f8778]"
                  : "bg-gradient-to-br from-[#d9d5cc] via-[#9f9788] to-[#5d574d]",
              )}
            />
            <p
              className={cn(
                "font-mono text-xs tracking-[0.22em]",
                isLime ? "text-black/70" : "text-white/70",
              )}
            >
              4829  ••••  ••••  0194
            </p>
          </div>
          <div
            className={cn(
              "shrink-0",
              compact ? "size-16" : "size-24",
              isLime ? "text-pros-ink" : "text-white",
            )}
          >
            <WireGlobe />
          </div>
        </div>
      </div>
    </div>
  );
}
