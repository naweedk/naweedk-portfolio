import type { PortfolioProfile } from "../config/profile";

interface ExperienceSectionProps {
  profile: PortfolioProfile;
}

export function ExperienceSection({ profile }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#070807] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#d8ff3f]">
              02 / PROFESSIONAL JOURNEY
            </div>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-6xl">
              WHERE I&apos;VE WORKED.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a6aba0]">
            Building practical digital solutions through frontend engineering,
            backend integration, and modern web technologies.
          </p>
        </div>

        <div className="space-y-6">
          {profile.experience.map((exp, idx) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="rounded-3xl border border-white/10 bg-[#0e100d] p-6 transition hover:border-[#d8ff3f]/40 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[#d8ff3f]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a6aba0]">
                      {exp.location}
                    </span>
                    {exp.employmentType && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a6aba0]">
                        {exp.employmentType}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-4xl">
                    {exp.company}
                  </h3>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#d8ff3f]">
                    {exp.role}
                  </div>
                </div>

                <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#a6aba0] sm:text-right">
                  {exp.period}
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#a6aba0] sm:text-base">
                {exp.note}
              </p>

              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#070807]/70 p-5">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d8ff3f]">
                    Key Responsibilities
                  </div>
                  <ul className="grid grid-cols-1 gap-2.5 text-sm text-[#f3f3ef]/90 md:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff3f]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {((exp.techStack && exp.techStack.length > 0) ||
                (exp.relatedProjects && exp.relatedProjects.length > 0)) && (
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {exp.techStack && exp.techStack.length > 0 && (
                    <div>
                      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666b61]">
                        Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#070807]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f3f3ef]/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {exp.relatedProjects && exp.relatedProjects.length > 0 && (
                    <div>
                      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666b61]">
                        Related Projects
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {exp.relatedProjects.map((project) => (
                          <span
                            key={project}
                            className="rounded-full border border-[#d8ff3f]/25 bg-[#d8ff3f]/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f3f3ef]/90"
                          >
                            {project}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
