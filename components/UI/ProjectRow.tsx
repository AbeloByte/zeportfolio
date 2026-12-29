"use client";

import { Project } from "@/types";
import { robotHint } from "@/data/robotGuide";
import { TapedPhoto } from "../shared/Storybook";
import ProjectLinks from "./ProjectLinks";

interface Props {
  project: Project;
  index: number;
}

/**
 * List view: a project as an open sketchbook spread. The screenshot is taped
 * to one page, the notes are on the other, and the sides swap every row.
 */
const ProjectRow = ({ project, index }: Props) => {
  const flipped = index % 2 === 1;

  return (
    <article
      data-robot-say={robotHint.project(project)}
      className={`group grid rounded-md border border-creamLine bg-[#FBF6EA] ${
        flipped ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      }`}
    >
      {/* Screenshot page */}
      <div className={`flex items-center p-5 pt-8 sm:p-8 lg:p-10 ${flipped ? "md:order-2" : ""}`}>
        <TapedPhoto
          src={project.image}
          alt={`${project.title} screenshot`}
          tilt={flipped ? 1.2 : -1.2}
          aspect="aspect-[2/1]"
          sizes="(min-width: 1280px) 660px, (min-width: 768px) 55vw, 90vw"
          className="w-full transition-[rotate] duration-500 ease-out-expo group-hover:rotate-0!"
        />
      </div>

      {/* Notes page, with the fold of the book along its inner edge */}
      <div
        className={`flex flex-col justify-center gap-4 border-dashed border-creamLine px-5 pb-7 sm:px-8 md:my-8 md:py-2 lg:px-10 ${
          flipped ? "md:border-r" : "md:border-l"
        }`}
      >
        <div>
          <span aria-hidden className="block -rotate-2 font-script text-2xl leading-none text-dusk/65">
            no. {index + 1}
          </span>
          <h3 className="mt-2 text-balance font-display text-4xl font-semibold leading-[0.95] text-dusk lg:text-5xl">
            {project.title}
          </h3>
        </div>
        <p className="font-general-sans text-[15px] leading-relaxed text-dusk/75 lg:text-base">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-dusk/25 px-2.5 py-0.5 font-type text-xs text-dusk/80">
              {tag}
            </span>
          ))}
        </div>
        <ProjectLinks project={project} prominent />
      </div>
    </article>
  );
};

export default ProjectRow;
