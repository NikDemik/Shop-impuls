/** Серии, для которых сгенерированы векторно-стилизованные иллюстрации в public/images/series/ */
const SERIES_ILLUSTRATIONS = new Set([
  "yunior",
  "yunior-pro",
  "yunior-pro-rt",
  "mini",
  "slim",
  "yunior-smart",
  "triatlon",
  "triatlon-t",
  "bokser",
  "master",
  "master-rossiya",
  "yunior-rossiya",
  "fristayl-rossiya",
  "forvard-rossiya",
  "fora-rossiya",
  "forvard-33",
  "fora-31",
  "fora-33",
  "kontur",
  "modulnye",
  "bokser-s",
  "bokser-rm",
  "forvard-31",
]);

/** Путь к иллюстрации серии для тёмного фона, либо null если используется фолбэк */
export function getSeriesIllustration(slug: string): string | null {
  return SERIES_ILLUSTRATIONS.has(slug) ? `/images/series/${slug}.webp` : null;
}
