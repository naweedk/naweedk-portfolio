import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import type { PortfolioProfile } from "../config/profile";

interface ContactFooterProps {
  profile: PortfolioProfile;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#070807] pt-24 pb-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(216, 255, 63, 0.14), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#d8ff3f]">
            05 / Start a Project
          </div>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight text-[#f3f3ef] sm:text-8xl">
            Let&apos;s build something that{" "}
            <span className="text-[#d8ff3f]">moves.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#a6aba0]">
            Available for select freelance collaborations, 3D product launches,
            and creative engineering contracts.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#d8ff3f] px-6 py-3.5 text-sm font-semibold text-[#070807] transition hover:bg-[#e8ff85]"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0e100d] px-5 py-3.5 font-mono text-xs text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#d8ff3f]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs uppercase tracking-wider text-[#666b61]">
          <div>
            © {new Date().getFullYear()} {profile.displayName}. All rights
            reserved.
          </div>
          <div className="flex items-center gap-5 text-[#a6aba0]">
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

        {/* <div
          aria-hidden="true"
          className="pointer-events-none mt-8 select-none overflow-hidden text-center font-display text-[14vw] font-extrabold uppercase leading-none tracking-tight text-white/[0.03]"
        >
          {profile.firstName} {profile.lastName}
        </div> */}
      </div>
    </footer>
  );
}
