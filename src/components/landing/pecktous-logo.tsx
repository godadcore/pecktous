import { cn } from "@/lib/utils";

type PecktousLogoProps = {
  className?: string;
  tone?: "ink" | "white" | "lilac";
};

export function PecktousLogo({ className, tone = "ink" }: PecktousLogoProps) {
  const fill =
    tone === "white" ? "#ffffff" : tone === "lilac" ? "#c9b1ff" : "#1b4332";

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("size-9 shrink-0", className)}
    >
      <ellipse cx="32" cy="14" rx="11" ry="13" fill={fill} />
      <ellipse cx="32" cy="50" rx="11" ry="13" fill={fill} />
      <ellipse cx="14" cy="32" rx="13" ry="11" fill={fill} />
      <ellipse cx="50" cy="32" rx="13" ry="11" fill={fill} />
    </svg>
  );
}
