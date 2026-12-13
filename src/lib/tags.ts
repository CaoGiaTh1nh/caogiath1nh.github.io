// Tag pages: one per tag used by a published post or project.
import { getPosts, getProjects, type Entry } from '@/lib/content';

/** "HTTP Request Smuggling" → "http-request-smuggling", "EnigmaXplore 3.0" → "enigmaxplore-3-0" */
export function tagSlug(tag: string): string {
	return tag
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '') // strip diacritics
		.replace(/đ/gi, 'd')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export const tagUrl = (tag: string) => `/tags/${tagSlug(tag)}/`;

export interface Tag {
	slug: string;
	/** Display name — the spelling used by the most recent entry */
	name: string;
	/** Newest first */
	entries: Entry[];
}

const tagSlugsOf = (entry: Entry) => new Set(entry.data.tags.map(tagSlug).filter(Boolean));

/**
 * Up to `limit` entries of `pool` most related to `entry`. Each shared tag
 * scores by how rare it is in the pool — log(pool size / entries with it) —
 * so a tag every post carries (e.g. "Writeup") counts for nothing. Ties go to
 * the newest; entries sharing no meaningful tag are left out, never padded in.
 */
export function relatedEntries<T extends Entry>(pool: T[], entry: T, limit = 3): T[] {
	const counts = new Map<string, number>();
	for (const item of pool) for (const slug of tagSlugsOf(item)) counts.set(slug, (counts.get(slug) ?? 0) + 1);
	const mine = tagSlugsOf(entry);
	const weight = (slug: string) => Math.log(pool.length / (counts.get(slug) ?? pool.length));
	return pool
		.filter((item) => item.id !== entry.id)
		.map((item) => ({
			item,
			// Rounded so equal tag sets tie exactly despite float summation order
			score: Math.round([...tagSlugsOf(item)].filter((s) => mine.has(s)).reduce((sum, s) => sum + weight(s), 0) * 1e6),
		}))
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score || b.item.data.published.getTime() - a.item.data.published.getTime())
		.slice(0, limit)
		.map(({ item }) => item);
}

/** Every tag, most-used first (ties alphabetical). Tags differing only in case or punctuation merge. */
export async function getTags(): Promise<Tag[]> {
	const entries = [...(await getProjects()), ...(await getPosts())].sort(
		(a, b) => b.data.published.getTime() - a.data.published.getTime(),
	);
	const bySlug = new Map<string, Tag>();
	for (const entry of entries) {
		const seen = new Set<string>(); // one entry counts once per tag, however it is spelled
		for (const name of entry.data.tags) {
			const slug = tagSlug(name);
			if (!slug || seen.has(slug)) continue;
			seen.add(slug);
			const tag = bySlug.get(slug) ?? { slug, name, entries: [] };
			tag.entries.push(entry);
			bySlug.set(slug, tag);
		}
	}
	return [...bySlug.values()].sort(
		(a, b) => b.entries.length - a.entries.length || a.name.localeCompare(b.name),
	);
}
