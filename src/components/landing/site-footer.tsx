import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Linkedin01Icon,
  InstagramIcon,
  NewTwitterIcon,
  File01Icon,
} from "@hugeicons/core-free-icons";
import { Marquee } from "./marquee";

const social = [
  { label: "Articles", href: "/about", icon: File01Icon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin01Icon,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/",
    icon: NewTwitterIcon,
    external: true,
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-white">
      <Marquee />
      <div className="border-b border-forest/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 text-[13px] font-medium text-ink sm:px-6 lg:px-8">
          {social.map((item, index) => {
            const content = (
              <span className="inline-flex items-center gap-2 hover:text-forest-deep">
                <HugeiconsIcon icon={item.icon} size={16} strokeWidth={1.7} />
                {item.label}
              </span>
            );

            return (
              <span key={item.label} className="flex items-center gap-5">
                {"external" in item && item.external ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <Link href={item.href}>{content}</Link>
                )}
                {index < social.length - 1 ? (
                  <span
                    aria-hidden
                    className="inline-block size-1.5 rounded-full border border-forest-deep"
                  />
                ) : null}
              </span>
            );
          })}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-mute sm:px-6 lg:px-8">
        <p>© 2026 Pecktous. Money that moves with you.</p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-forest-deep">
            About
          </Link>
          <Link href="/pricing" className="hover:text-forest-deep">
            Pricing
          </Link>
          <Link href="/login" className="hover:text-forest-deep">
            Log in
          </Link>
        </div>
      </div>
    </footer>
  );
}
