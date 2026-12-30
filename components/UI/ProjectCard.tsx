import Image from "next/image";
import { Project } from "@/types";
import { robotHint } from "@/data/robotGuide";
import ProjectLinks from "./ProjectLinks";

/** Grid view: the screenshot with its notes underneath, flat on the page. */
const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article data-robot-say={robotHint.project(project)} className="flex h-full flex-col">
      <div className="relative aspect-[2/1] overflow-hidden rounded border border-dusk/15">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 90vw"
          className="object-cover object-top"
        />
      </div>

      <h3 className="mt-4 font-display text-2xl font-semibold leading-none text-dusk">
        {project.title}
        {project.inProgress && (
          <span className="ml-3 inline-block align-middle font-type text-xs font-normal text-dusk/75">In progress</span>
        )}
      </h3>
      <p className="mt-2 font-general-sans text-sm leading-relaxed text-dusk/75">{project.description}</p>
      <p className="mb-3 mt-2 font-type text-xs text-dusk/75">{project.tags.join(" · ")}</p>
      <div className="mt-auto">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

export default ProjectCard;
