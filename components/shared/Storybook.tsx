/* ────────────────────────────────────────────────
   Small shared pieces of the storybook look.
   ──────────────────────────────────────────────── */

const GRAIN_TONES = {
  /** cool, for sky sections */
  sky: "0 0 0 0 0.1 0 0 0 0 0.12 0 0 0 0 0.15 0 0 0 0.55 0",
  /** warm, for cream / paper sections */
  paper: "0 0 0 0 0.35 0 0 0 0 0.28 0 0 0 0 0.18 0 0 0 0.35 0",
} as const;

const grainUrl = (tone: keyof typeof GRAIN_TONES) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='${GRAIN_TONES[tone]}'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Paper grain overlay. Put it first inside a `relative overflow-hidden` section. */
export function Grain({ tone = "paper", opacity = 0.6 }: { tone?: keyof typeof GRAIN_TONES; opacity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 mix-blend-multiply"
      style={{ backgroundImage: grainUrl(tone), opacity }}
    />
  );
}
