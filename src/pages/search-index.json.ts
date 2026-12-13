import type { APIRoute } from 'astro';
import { getAllPosts, getProjects, entryUrl, type Entry } from '@/lib/content';
import { buildHaystack } from '@/lib/search';

// Static endpoint: emitted as `dist/search-index.json` at build time and
// fetched by the search modal on first open. Built straight from the
// collections, so it covers every entry regardless of what any page renders.

interface SearchItem {
	title: string;
	description: string;
	link: string;
	type: 'project' | 'blog';
	tags: string[];
	/** ISO date the entry was published */
	published: string;
	/** Title + description + tags, already normalised (see lib/search.ts), so the client filters without re-normalising */
	haystack: string;
}

const toItem = (entry: Entry): SearchItem => ({
	title: entry.data.title,
	description: entry.data.description,
	link: entryUrl(entry),
	type: entry.collection === 'projects' ? 'project' : 'blog',
	tags: entry.data.tags,
	published: entry.data.published.toISOString(),
	haystack: buildHaystack(entry.data.title, entry.data.description, entry.data.tags),
});

export const GET: APIRoute = async () => {
	const [projects, posts] = await Promise.all([getProjects(), getAllPosts()]);

	// Newest first, matching the order the listing pages render in
	const items = [...projects, ...posts]
		.map(toItem)
		.sort((a, b) => b.published.localeCompare(a.published));

	return new Response(JSON.stringify(items), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
