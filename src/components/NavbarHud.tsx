import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, RotateCw, X } from "lucide-react";
import type { PortfolioProfile } from "../config/profile";

interface NavbarHudProps {
  profile: PortfolioProfile;
  isBackFace: boolean;
  onFlipPass: () => void;
  onResetPass: () => void;
}

const NAV_LINKS = [
  { num: "01", label: "About", href: "#hero" },
  { num: "02", label: "Experience", href: "#experience" },
  { num: "03", label: "Projects", href: "#projects" },
  { num: "04", label: "Contact", href: "#contact" },
];

export function NavbarHud({
  profile,
  isBackFace,
  onFlipPass,
  onResetPass,
}: NavbarHudProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
        <a
          href="#hero"
          aria-label="Back to top"
          className="pointer-events-auto group grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#070807]/70 backdrop-blur-md transition hover:border-[#d8ff3f]/70"
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="h-6 w-6 text-[#f3f3ef] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#d8ff3f]"
          >
            <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M18 4L22.5 18M32 18L18 22.5M18 32L13.5 18M4 18L18 13.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </a>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#070807]/75 px-3 py-1.5 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={onFlipPass}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d8ff3f] transition hover:bg-[#d8ff3f]/15 cursor-pointer"
            >
              <RotateCw className="h-3 w-3" />
              <span>{isBackFace ? "Show Front" : "Flip Pass"}</span>
            </button>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            {NAV_LINKS.map((item, idx) => (
              <span key={item.href} className="inline-flex items-center">
                <a
                  href={item.href}
                  className="rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3f3ef]/85 transition hover:text-[#d8ff3f]"
                >
                  {item.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <span className="text-white/20" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </nav>

          <button
            type="button"
            onClick={onFlipPass}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#070807]/75 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3f3ef] backdrop-blur-md transition hover:border-[#d8ff3f]/70 hover:text-[#d8ff3f] md:hidden cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5 text-[#d8ff3f]" />
            <span>{isBackFace ? "Show Front" : "Flip Pass"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-3 rounded-full border border-[#d8ff3f]/75 bg-[#070807]/80 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#f3f3ef] backdrop-blur-md transition hover:bg-[#d8ff3f] hover:text-[#070807] md:hidden cursor-pointer"
          >
            <span>Menu</span>
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#070807]/96 px-6 py-6 backdrop-blur-xl sm:px-10 sm:py-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#d8ff3f]">
              {profile.displayName} · {profile.edition}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f] cursor-pointer"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-2 py-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-4 border-b border-white/10 py-3 transition hover:border-[#d8ff3f]/50 sm:gap-8 sm:py-4"
              >
                <span className="font-mono text-xs text-[#d8ff3f] sm:text-sm">
                  {item.num}
                </span>
                <span className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#f3f3ef] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#d8ff3f] sm:text-6xl">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d8ff3f]" />
                    <span>Copied {profile.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetPass();
                  setMenuOpen(false);
                }}
                className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#a6aba0] transition hover:border-white/40 hover:text-[#f3f3ef] cursor-pointer"
              >
                Reset 3D Pass
              </button>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-wider text-[#a6aba0]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#d8ff3f]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#d8ff3f]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#d8ff3f]"
              >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
