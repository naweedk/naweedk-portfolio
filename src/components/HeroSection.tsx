import { useEffect, useState } from "react";
import { ArrowDown, Globe, RotateCw } from "lucide-react";
import type { PortfolioProfile } from "../config/profile";
import { LanyardPassScene } from "../three/LanyardPassScene";

interface HeroSectionProps {
  profile: PortfolioProfile;
  flipSignal: number;
  resetSignal: number;
  isBackFace: boolean;
  onFlipPass: () => void;
  onFaceChange: (isBack: boolean) => void;
}

export function HeroSection({
  profile,
  flipSignal,
  resetSignal,
  isBackFace,
  onFlipPass,
  onFaceChange,
}: HeroSectionProps) {
  const formatMumbaiTime = () =>
    new Date().toLocaleTimeString("en-IN", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  const [clock, setClock] = useState(formatMumbaiTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatMumbaiTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, [profile.timezone]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#070807]"
    >
      {/* Atmospheric dark emerald/lime rim lighting backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 65% at 62% 38%, rgba(164, 232, 34, 0.22) 0%, rgba(44, 78, 12, 0.26) 38%, rgba(7, 8, 7, 0.96) 76%), radial-gradient(ellipse 40% 50% at 32% 45%, rgba(82, 132, 24, 0.16) 0%, rgba(7, 8, 7, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Subtle centered ambient backdrop silhouette behind the hanging 3D pass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative h-[78vh] w-[62vw] max-w-[760px] rounded-full bg-[radial-gradient(circle_at_58%_40%,rgba(216,255,63,0.14),rgba(16,24,12,0.55)_45%,transparent_72%)] blur-2xl" />
      </div>

      {/* Monumental Split Condensed Display Name (behind the 3D pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mx-auto w-full max-w-[1440px] select-none px-4 pb-10 sm:px-8 sm:pb-6"
      >
        <div className="flex items-baseline justify-between gap-x-4 leading-[0.84]">
          <span className="whitespace-nowrap font-display text-[clamp(3.2rem,11.6vw,10.5rem)] font-extrabold uppercase tracking-[-0.025em] text-[#f3f3ef]">
            {profile.firstName}
          </span>
          <span className="whitespace-nowrap font-display text-[clamp(3.2rem,11.6vw,10.5rem)] font-extrabold uppercase tracking-[-0.025em] text-[#d8ff3f]">
            {profile.lastName}
          </span>
        </div>
      </div>

      {/* Interactive 3D WebGL Lanyard & Acrylic Pass Canvas (in front of typography) */}
      <div className="absolute inset-0 z-20">
        <LanyardPassScene
          profile={profile}
          flipSignal={flipSignal}
          resetSignal={resetSignal}
          onFaceChange={onFaceChange}
        />
      </div>

      {/* Mid-Left Status Pill & Mid-Right Editorial Bio */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-30 mx-auto flex w-full max-w-[1440px] -translate-y-1/2 flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="pointer-events-auto inline-flex w-fit items-center overflow-hidden rounded-sm border border-white/15 bg-[#070807]/85 backdrop-blur-md">
          <span className="grid h-10 w-10 place-items-center bg-[#d8ff3f] text-[#070807]">
            <Globe className="h-4 w-4" />
          </span>
          <div className="px-3.5 py-1.5 font-mono text-[10px] leading-tight uppercase tracking-[0.12em] text-[#f3f3ef]">
            <div>
              LOCAL TIME · <span className="text-[#d8ff3f]">{clock}</span>
            </div>
            <div className="text-[#a6aba0]">{profile.locationLabel}</div>
          </div>
        </div>

        <p className="max-w-[330px] text-left text-sm leading-relaxed text-[#f3f3ef]/85 sm:text-right">
          {profile.bio}
        </p>
      </div>

      {/* Bottom Interactive Controls & Scroll Cue */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pb-4 sm:px-8">
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-[#070807]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6aba0] backdrop-blur">
            Drag to swing · Flick or double-click to flip
          </span>
          <button
            type="button"
            onClick={onFlipPass}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d8ff3f]/40 bg-[#070807]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d8ff3f] backdrop-blur transition hover:bg-[#d8ff3f] hover:text-[#070807] sm:hidden cursor-pointer"
          >
            <RotateCw className="h-3 w-3" />
            {isBackFace ? "Front" : "Back"}
          </button>
        </div>

        <a
          href="#experience"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#070807]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f3f3ef] backdrop-blur transition hover:border-[#d8ff3f] hover:text-[#d8ff3f]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3 w-3 text-[#d8ff3f]" />
        </a>
      </div>
    </section>
  );
}
