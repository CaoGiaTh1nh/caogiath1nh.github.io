// Shared by the build-time index (`src/pages/search-index.json.ts`), the
// search modal and the on-page card filter (`ArticleCard.astro`). All of them
// derive and match text the same way, so a query returns the same entries in
// each.

/** Lowercase without diacritics, so "tieng viet" finds "Tiếng Việt" */
export function normalize(text: string): string {
	return text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();
}

/** Text a query is matched against: title, description and tags. */
export function buildHaystack(title: string, description: string, tags: string[] = []): string {
	return normalize([title, description, ...tags].join(' '));
}

/** The query split into normalised words; empty when there is nothing to search for */
export const queryTerms = (query: string): string[] => normalize(query).split(/\s+/).filter(Boolean);

/** Every word of the query has to appear somewhere, in any order */
export const matchesTerms = (haystack: string, terms: string[]): boolean =>
	terms.length > 0 && terms.every((term) => haystack.includes(term));
