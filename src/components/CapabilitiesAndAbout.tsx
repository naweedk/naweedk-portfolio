import { ArrowUpRight, Check } from "lucide-react";
import type { PortfolioProfile } from "../config/profile";

interface CapabilitiesAndAboutProps {
  profile: PortfolioProfile;
}

export function CapabilitiesAndAbout({ profile }: CapabilitiesAndAboutProps) {
  return (
    <>
      <section
        id="skills"
        className="border-t border-white/10 bg-[#090b08] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#d8ff3f]">
                03 / Capabilities
              </div>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-6xl">
                Full-stack craft.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#a6aba0]">
              From real-time WebGL shaders and tactile physics to production React systems ready for launch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.capabilities.map((cap) => (
              <article
                key={cap.index}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0e100d] p-7 transition hover:border-[#d8ff3f]/40"
              >
                <div>
                  <span className="font-mono text-xs text-[#d8ff3f]">
                    {cap.index}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f3f3ef]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a6aba0]">
                    {cap.description}
                  </p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-5">
                  {cap.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 font-mono text-xs text-[#f3f3ef]/85"
                    >
                      <Check className="h-3.5 w-3.5 text-[#d8ff3f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-white/10 bg-[#070807] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#d8ff3f]">
              04 / About & Experience
            </div>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-6xl">
              Precision with personality.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#a6aba0]">
              {profile.bio}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#hero"
                className="inline-flex items-center gap-2 rounded-full border border-[#d8ff3f]/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#d8ff3f] transition hover:bg-[#d8ff3f] hover:text-[#070807]"
              >
                <span>Inspect 3D Pass</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="rounded-full border border-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#a6aba0]">
                {profile.availabilityLabel}
              </span>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {profile.experience.map((exp) => (
              <div
                key={`${exp.period}-${exp.role}`}
                className="rounded-2xl border border-white/10 bg-[#0e100d] p-6 transition hover:border-white/25"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#f3f3ef]">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#d8ff3f]">
                    {exp.period}
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-wider text-[#666b61]">
                  {exp.company}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#a6aba0]">
                  {exp.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
