import Image from "next/image";
import { giftSites } from "@/data/projects";
import ProjectLinks from "./ProjectLinks";

/** Strip under the projects: the two sites made as gifts, on the grid's columns. */
const GiftSites = () => (
  <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-dusk/15 pt-12 md:grid-cols-2 lg:grid-cols-3">
    <div className="md:col-span-2 lg:col-span-1">
      <p className="font-script text-2xl leading-none text-dusk/75">made as a gift</p>
      <h3 className="mt-2 font-display text-4xl font-semibold lowercase leading-[0.95] text-dusk">for two creators.</h3>
      <p className="mt-3 max-w-sm font-general-sans text-sm leading-relaxed text-dusk/75">
        One travel site design, shaped for two Ethiopian YouTubers who film the world in Amharic. Both sites work in English and Amharic.
      </p>
    </div>

    {giftSites.map((site) => (
      <article key={site.title} className="flex flex-col">
        <div className="relative aspect-[2/1] overflow-hidden rounded border border-dusk/15">
          <Image
            src={site.image}
            alt={`${site.title} website screenshot`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 90vw"
            className="object-cover object-top"
          />
        </div>
        <h4 className="mt-4 font-display text-2xl font-semibold leading-none text-dusk">{site.title}</h4>
        <p className="mb-3 mt-2 font-general-sans text-sm leading-relaxed text-dusk/75">{site.description}</p>
        <div className="mt-auto">
          <ProjectLinks project={site} />
        </div>
      </article>
    ))}
  </div>
);

export default GiftSites;
