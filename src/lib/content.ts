// Single place that reads the content collections. Pages, the home search and
// the search index all go through here, so ordering, draft filtering and card
// data cannot drift apart between them.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { readingTime } from '@/lib/readingTime';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;
export type Entry = Post | Project;

const newestFirst = (a: Entry, b: Entry) => b.data.published.getTime() - a.data.published.getTime();

// Drafts show up in `astro dev` so they can be previewed, never in a build
const visible = (entry: Entry) => import.meta.env.DEV || !entry.data.draft;

export async function getProjects(): Promise<Project[]> {
	return (await getCollection('projects', visible)).sort(newestFirst);
}

/** Every blog entry, newest first — including any nested inside a post folder. */
export async function getAllPosts(): Promise<Post[]> {
	return (await getCollection('blog', visible)).sort(newestFirst);
}

/** One entry per post folder (`blog/<folder>/index.md`), newest first. */
export async function getPosts(): Promise<Post[]> {
	return (await getAllPosts()).filter((post) => !post.id.includes('/'));
}

export const entryUrl = (entry: Entry) => `/${entry.collection}/${entry.id}/`;

/** Entries (newest first) grouped by the year they were published, newest year first. */
export function groupByYear<T extends Entry>(entries: T[]): { year: number; entries: T[] }[] {
	const groups = new Map<number, T[]>();
	for (const entry of entries) {
		// UTC, like formatDate, so a post never lands in a different year per machine
		const year = entry.data.published.getUTCFullYear();
		groups.set(year, [...(groups.get(year) ?? []), entry]);
	}
	return [...groups].map(([year, list]) => ({ year, entries: list }));
}

/** The newer and older neighbours of `entry` within `entries` (newest first). */
export function neighbours<T extends Entry>(entries: T[], entry: T) {
	const index = entries.findIndex((item) => item.id === entry.id);
	const link = (item?: T) => (item ? { title: item.data.title, href: entryUrl(item) } : null);
	return { newer: link(entries[index - 1]), older: link(entries[index + 1]) };
}

/**
 * The one date the site shows: the last update, which for an entry never
 * revised is its publish date. `published` itself stays in metadata only
 * (ordering, SEO, RSS).
 */
export const shownDate = (entry: Entry): Date => entry.data.updated ?? entry.data.published;

export interface CardData {
	href: string;
	title: string;
	description: string;
	banner?: ImageMetadata | string;
	date: Date;
	readingTime: number;
	tags: string[];
}

export function toCard(entry: Entry): CardData {
	return {
		href: entryUrl(entry),
		title: entry.data.title,
		description: entry.data.description,
		banner: entry.data.banner,
		date: shownDate(entry),
		readingTime: readingTime(entry.body ?? ''),
		tags: entry.data.tags,
	};
}
