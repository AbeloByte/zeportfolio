/** Last item in the projects section: a blurred, made-up page preview. */
const BlurredPreview = () => (
  <div aria-hidden className="relative aspect-[2/1] overflow-hidden rounded border border-dashed border-dusk/30 bg-[#F6F1E4]">
    <div className="absolute inset-0 flex flex-col p-[6%] blur-[5px]">
      <div className="flex items-center justify-between">
        <span className="h-2 w-[16%] rounded-full bg-dusk/60" />
        <span className="h-2.5 w-[12%] rounded-full bg-[#C99A3F]" />
      </div>
      <div className="flex flex-1 items-center gap-[8%]">
        <div className="flex w-1/2 flex-col gap-[7px]">
          <span className="h-3 w-full rounded-full bg-dusk/70" />
          <span className="h-3 w-3/4 rounded-full bg-dusk/70" />
          <span className="h-1.5 w-5/6 rounded-full bg-dusk/30" />
          <span className="mt-1 h-3.5 w-2/5 rounded-full bg-skyDeep" />
        </div>
        <div className="flex h-3/4 flex-1 items-end gap-[8%] rounded-md bg-skyDeep/25 p-[6%]">
          <span className="h-1/2 flex-1 rounded-sm bg-skyDeep/70" />
          <span className="h-full flex-1 rounded-sm bg-[#C99A3F]/80" />
          <span className="h-3/4 flex-1 rounded-sm bg-dusk/60" />
        </div>
      </div>
    </div>
  </div>
);

const TITLE = "More coming soon";
const NOTE = "I'm building the next one now. Check back in a little while.";

/** Grid view, same shape as ProjectCard. */
export const ComingSoonCard = () => (
  <div className="flex h-full flex-col">
    <BlurredPreview />
    <h3 className="mt-4 font-display text-2xl font-semibold leading-none text-dusk">{TITLE}</h3>
    <p className="mt-2 font-general-sans text-sm leading-relaxed text-dusk/75">{NOTE}</p>
  </div>
);

/** List view, same columns as ProjectRow. */
export const ComingSoonRow = () => (
  <div className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-x-4 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-x-7 md:grid-cols-[240px_minmax(0,1fr)] md:gap-x-9">
    <BlurredPreview />
    <div className="min-w-0">
      <h3 className="font-display text-2xl font-semibold leading-none text-dusk md:text-[28px]">{TITLE}</h3>
      <p className="mt-2 max-w-xl font-general-sans text-sm leading-relaxed text-dusk/75">{NOTE}</p>
    </div>
  </div>
);
