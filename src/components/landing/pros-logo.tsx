import { cn } from "@/lib/utils";

type ProsLogoProps = {
  className?: string;
  tone?: "ink" | "white";
};

export function ProsLogo({ className, tone = "ink" }: ProsLogoProps) {
  const fill = tone === "white" ? "#ffffff" : "#0b0b0b";

  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn("size-8 shrink-0", className)}
    >
      <path
        fill={fill}
        d="M24 4c3.2 0 5.8 2.6 5.8 5.8S27.2 15.6 24 15.6 18.2 13 18.2 9.8 20.8 4 24 4Zm0 28.4c3.2 0 5.8 2.6 5.8 5.8S27.2 44 24 44s-5.8-2.6-5.8-5.8 2.6-5.8 5.8-5.8ZM9.8 18.2C13 18.2 15.6 20.8 15.6 24S13 29.8 9.8 29.8 4 27.2 4 24s2.6-5.8 5.8-5.8Zm28.4 0c3.2 0 5.8 2.6 5.8 5.8s-2.6 5.8-5.8 5.8S32.4 27.2 32.4 24s2.6-5.8 5.8-5.8Z"
      />
    </svg>
  );
}
