import { Project } from "@/types";

const linkClass =
  "inline-flex items-center gap-1 border-b border-dusk/30 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-dusk/80 transition-colors hover:border-dusk hover:text-dusk";

/* The live demo as a filled button, for layouts with room for it. */
const buttonClass =
  "inline-flex items-center gap-1.5 rounded-full bg-dusk px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-skyDeep";

/* Drawn arrow: the ↗ character renders as a blue emoji on Windows. */
const Arrow = () => (
  <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden>
    <path d="M2 8L8 2M3.5 2H8v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** "Code / Live" links under a project. `prominent` leads with Live as a button. */
export default function ProjectLinks({ project, prominent = false }: { project: Project; prominent?: boolean }) {
  const code = (
    <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${project.title} source code on GitHub`}>
      Code <Arrow />
    </a>
  );
  const live = project.demo && (
    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={prominent ? buttonClass : linkClass} aria-label={`${project.title} live demo`}>
      Live <Arrow />
    </a>
  );

  return (
    <div className="mt-1 flex items-center gap-5">
      {prominent ? <>{live}{code}</> : <>{code}{live}</>}
    </div>
  );
}
