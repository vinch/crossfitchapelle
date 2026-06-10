import type { PageServerLoad } from "./$types";

const CTA_COUNT = 32;

const CTA_ALT_TEXTS = [
  "Membre CrossFit Chapelle en entraînement",
  "Entraînement CrossFit à Chapelle-lez-Herlaimont",
  "Coaching sportif adapté à tous les niveaux",
];

function pickRandomCtaImages(count: number) {
  const indices = Array.from({ length: CTA_COUNT }, (_, i) => i + 1);

  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  return indices.slice(0, count).map((num, i) => ({
    src: `/CTA${num}.jpg`,
    alt: CTA_ALT_TEXTS[i],
    className: `image-${i + 1}` as const,
  }));
}

export const load: PageServerLoad = () => ({
  ctaImages: pickRandomCtaImages(3),
});
