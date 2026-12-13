// Series: blog posts that share a `series` name in their frontmatter. Parts run
// oldest first, so a new post joins at the end without renumbering the rest.
import { entryUrl, getPosts, type Post } from '@/lib/content';
import { tagSlug } from '@/lib/tags';

export interface Series {
	slug: string;
	name: string;
	/** Oldest first: parts[0] is part 1 */
	parts: Post[];
}

export const seriesUrl = (slug: string) => `/series/${slug}/`;

// Same-day posts fall back to the title, so the order never depends on the build
const partOrder = (a: Post, b: Post) =>
	a.data.published.getTime() - b.data.published.getTime() || a.data.title.localeCompare(b.data.title);

/** Every series, the one with the newest part first. */
export async function getSeries(): Promise<Series[]> {
	const bySlug = new Map<string, Series>();
	for (const post of await getPosts()) {
		const name = post.data.series?.trim();
		if (!name) continue;
		const slug = tagSlug(name);
		const series = bySlug.get(slug) ?? { slug, name, parts: [] };
		series.parts.push(post);
		bySlug.set(slug, series);
	}
	const all = [...bySlug.values()];
	for (const series of all) series.parts.sort(partOrder);
	const newest = (s: Series) => s.parts[s.parts.length - 1].data.published.getTime();
	return all.sort((a, b) => newest(b) - newest(a));
}

/** What a post page needs to show its place in a series */
export interface SeriesInfo {
	name: string;
	href: string;
	/** 0-based position of the current post */
	index: number;
	parts: { title: string; href: string }[];
}

export async function seriesInfo(post: Post): Promise<SeriesInfo | undefined> {
	const series = (await getSeries()).find((s) => s.parts.some((part) => part.id === post.id));
	if (!series) return undefined;
	return {
		name: series.name,
		href: seriesUrl(series.slug),
		index: series.parts.findIndex((part) => part.id === post.id),
		parts: series.parts.map((part) => ({ title: part.data.title, href: entryUrl(part) })),
	};
}
