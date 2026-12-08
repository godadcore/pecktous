import Link from "next/link";
import { PecktousLogo } from "@/components/landing/pecktous-logo";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-[calc(100vh-64px)] flex-1 items-center justify-center overflow-hidden bg-mist px-4 py-10 sm:min-h-[calc(100vh-68px)] sm:py-16">
      <div className="pointer-events-none absolute -left-20 top-10 size-64 rounded-full bg-lilac/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 size-72 rounded-full bg-forest/20 blur-3xl" />

      <div className="relative w-full max-w-md rounded-[24px] bg-white p-6 shadow-[0_30px_80px_rgba(27,67,50,0.12)] ring-1 ring-forest/10 sm:rounded-[28px] sm:p-9">
        <div className="mb-6 flex items-center gap-3 sm:mb-8">
          <PecktousLogo className="size-8" />
          <div>
            <p className="font-display text-lg font-semibold text-forest-deep">
              Pecktous
            </p>
            <p className="text-xs text-mute">Money that moves with you</p>
          </div>
        </div>
        <h1 className="font-display text-[1.75rem] font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-mute">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <div className="mt-6 text-sm text-mute">{footer}</div>
        <p className="mt-4 text-xs text-mute">
          Or go back to the{" "}
          <Link href="/" className="font-medium text-forest-deep underline">
            home page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
