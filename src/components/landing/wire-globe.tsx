import { cn } from "@/lib/utils";

type WireGlobeProps = {
  className?: string;
  stroke?: string;
};

export function WireGlobe({
  className,
  stroke = "currentColor",
}: WireGlobeProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("size-full", className)}
    >
      <circle cx="60" cy="60" r="52" stroke={stroke} strokeWidth="1.5" />
      <ellipse
        cx="60"
        cy="60"
        rx="26"
        ry="52"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <ellipse
        cx="60"
        cy="60"
        rx="52"
        ry="20"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path d="M8 60h104M60 8v104" stroke={stroke} strokeWidth="1.5" />
      <path
        d="M18 34c12 8 72 8 84 0M18 86c12-8 72-8 84 0"
        stroke={stroke}
        strokeWidth="1.5"
      />
    </svg>
  );
}
