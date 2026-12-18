import { Sparkles } from "lucide-react";
import type { PortfolioProfile } from "../config/profile";

interface TechTickerProps {
  profile: PortfolioProfile;
}

export function TechTicker({ profile }: TechTickerProps) {
  const tickerList = [...profile.tickerItems, ...profile.tickerItems];

  return (
    <div
      id="skills"
      className="overflow-hidden border-t border-b border-white/10 bg-[#0b0d0a] py-4 scroll-mt-20"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {tickerList.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#a6aba0]">
              {item}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#d8ff3f]" />
          </div>
        ))}
      </div>
    </div>
  );
}
