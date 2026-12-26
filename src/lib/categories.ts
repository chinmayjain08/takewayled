/** Product categories in display order, with the short label used on filter chips. */
export const CATEGORY_LABELS: Record<string, string> = {
  'Solar Street Lights': 'Solar Street Lights',
  'Indoor Commercial Lighting': 'Indoor Commercial',
  'Architectural & Facade': 'Architectural & Facade',
  'Commercial Floodlights': 'Commercial Floodlights',
  'Roadway & Street Lights': 'Roadway & Highway',
  'Industrial High Bays': 'Industrial High Bays',
  'Solar High Bays': 'Solar High Bays',
  'Smart Solar Spaces': 'Smart Solar Spaces',
  'Defence & Camp Solutions': 'Defence & Camp Solutions',
  'Solar CCTV Lights': 'Solar CCTV Lights',
  'Solar Inverters & ESS': 'Solar Inverters & ESS',
  'Solar Panels': 'Solar Panels & Modules',
  'Solar Floodlights': 'Solar Floodlights',
  'Solar Post & Landscape': 'Garden, Post & Landscape',
  'Underwater & Landscape': 'Underwater & Pool',
  'Portable Work Lights': 'Portable Work Lights',
};

/** Clearer wording for page titles, where the category name alone does not say "lights". */
const CATEGORY_TITLES: Record<string, string> = {
  'Architectural & Facade': 'Architectural & Facade Lights',
  'Underwater & Landscape': 'Underwater & Pool Lights',
  'Solar Post & Landscape': 'Solar Garden & Post Lights',
};

export function categoryTitle(category: string): string {
  return CATEGORY_TITLES[category] || category;
}

/** Known categories first, followed by any others already used by products. */
export function mergeCategories(used: (string | null | undefined)[]): string[] {
  const extras = used.filter((c): c is string => !!c && !(c in CATEGORY_LABELS));
  return [...Object.keys(CATEGORY_LABELS), ...Array.from(new Set(extras)).sort()];
}
