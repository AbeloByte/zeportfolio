import Image from "next/image";
import { Project } from "@/types";
import { robotHint } from "@/data/robotGuide";
import ProjectLinks from "./ProjectLinks";

/** List view: one flat line per project — small screenshot, short notes, links. */
const ProjectRow = ({ project }: { project: Project }) => {
  return (
    <article
      data-robot-say={robotHint.project(project)}
      className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-4 gap-y-3 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-x-7 md:grid-cols-[240px_minmax(0,1fr)_auto] md:items-center md:gap-x-9"
    >
      <div className="relative aspect-[2/1] self-start overflow-hidden rounded border border-dusk/15 md:self-center">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 768px) 240px, (min-width: 640px) 200px, 104px"
          className="object-cover object-top"
        />
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-2xl font-semibold leading-none text-dusk md:text-[28px]">
          {project.title}
          {project.inProgress && (
            <span className="ml-3 inline-block align-middle font-type text-xs font-normal text-dusk/75">In progress</span>
          )}
        </h3>
        <p className="mt-2 max-w-xl font-general-sans text-sm leading-relaxed text-dusk/75">{project.description}</p>
        <p className="mt-2 font-type text-xs text-dusk/75">{project.tags.join(" · ")}</p>
      </div>

      <div className="col-start-2 md:col-start-3">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

export default ProjectRow;
