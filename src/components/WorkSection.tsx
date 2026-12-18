import { useState, type MouseEvent } from "react";
import { ArrowUpRight, Github, Layers, X } from "lucide-react";
import type { PortfolioProfile, ProjectItem } from "../config/profile";

interface WorkSectionProps {
  profile: PortfolioProfile;
}

function ProjectPreviewFrame({
  project,
  large = false,
}: {
  project: ProjectItem;
  large?: boolean;
}) {
  if (!project.screenshotUrl) return null;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070807] ${
        large ? "aspect-[16/10]" : "aspect-[16/9]"
      }`}
    >
      <img
        src={project.screenshotUrl}
        alt={`${project.title} application screenshot`}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

function TiltProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [transform, setTransform] = useState(
    "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
  );
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;
    setTransform(
      `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`,
    );
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTransform("perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const hasScreenshot = Boolean(project.screenshotUrl);

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform }}
      className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0e100d] p-6 text-left transition-transform duration-200 ease-out hover:border-[#d8ff3f]/45 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(216, 255, 63, 0.13), transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        {hasScreenshot && <ProjectPreviewFrame project={project} />}

        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#d8ff3f]">
                {project.number}
              </span>
              {project.number === "01" && (
                <span className="rounded-full border border-[#d8ff3f]/40 bg-[#d8ff3f]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#d8ff3f]">
                  Featured
                </span>
              )}
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a6aba0]">
                {project.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`View ${project.title} details`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#f3f3ef] transition group-hover:border-[#d8ff3f] group-hover:bg-[#d8ff3f] group-hover:text-[#070807] cursor-pointer"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6">
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#f3f3ef] transition group-hover:text-[#d8ff3f] sm:text-4xl">
              {project.title}
            </h3>
            {project.subtitle && (
              <div className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#d8ff3f]">
                {project.subtitle}
              </div>
            )}
            <p className="mt-3 text-sm leading-relaxed text-[#a6aba0]">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-[#070807]/60 p-4">
            <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d8ff3f]">
              {project.contributionsLabel}
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#f3f3ef]/85">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d8ff3f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.architecture && (
            <div className="mt-4 rounded-xl border border-white/10 bg-[#070807]/80 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[#a6aba0]">
              <span className="text-[#d8ff3f]">PIPELINE: </span>
              {project.architecture}
            </div>
          )}

          {project.disclaimer && (
            <p className="mt-3 font-mono text-[10px] leading-relaxed text-[#666b61]">
              {project.disclaimer}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#070807]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f3f3ef]/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function WorkSection({ profile }: WorkSectionProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#070807] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#d8ff3f]">
              03 / SELECTED WORK
            </div>
            <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-6xl">
              THINGS I&apos;VE BUILT.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a6aba0]">
            A collection of digital products, web applications, and automation
            solutions I&apos;ve worked on, combining frontend engineering,
            full-stack development, and modern technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {profile.projects.map((project) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative my-auto w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0e100d] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/15 text-[#a6aba0] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#d8ff3f]">
              <Layers className="h-4 w-4" />
              <span>
                {selected.number} · {selected.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-[#f3f3ef] sm:text-5xl">
              {selected.title}
            </h3>
            {selected.subtitle && (
              <div className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#d8ff3f]">
                {selected.subtitle}
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#a6aba0] sm:text-base">
              {selected.summary}
            </p>

            {selected.screenshotUrl && (
              <div className="mt-5">
                <ProjectPreviewFrame project={selected} />
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#070807] p-5">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d8ff3f]">
                {selected.contributionsLabel}
              </div>
              <ul className="space-y-2.5 text-sm text-[#f3f3ef]/90">
                {selected.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff3f]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selected.architecture && (
              <div className="mt-4 rounded-xl border border-white/10 bg-[#070807] px-4 py-3 font-mono text-xs leading-relaxed text-[#a6aba0]">
                <span className="text-[#d8ff3f]">ARCHITECTURE: </span>
                {selected.architecture}
              </div>
            )}

            {selected.disclaimer && (
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#666b61]">
                {selected.disclaimer}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a6aba0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d8ff3f] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#070807] transition hover:bg-[#e7ff75]"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#f3f3ef] transition hover:border-[#d8ff3f] hover:text-[#d8ff3f]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
