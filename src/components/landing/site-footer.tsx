import { Marquee } from "./marquee";

const social = ["Articles", "LinkedIn", "Instagram", "Twitter"];

export function SiteFooter() {
  return (
    <footer className="bg-white">
      <Marquee />
      <div className="border-b border-black/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-[13px] font-medium text-pros-ink sm:px-6 lg:px-8">
          {social.map((item, index) => (
            <span key={item} className="flex items-center gap-5">
              <a href={`#${item.toLowerCase()}`} className="hover:opacity-70">
                {item}
              </a>
              {index < social.length - 1 ? (
                <span
                  aria-hidden
                  className="inline-block size-1.5 rounded-full border border-pros-ink"
                />
              ) : null}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-5 text-xs text-pros-mute sm:px-6 lg:px-8">
        <p>© 2026 PROS. Smart financial service.</p>
        <p>Built from a Pinterest motion reference.</p>
      </div>
    </footer>
  );
}
