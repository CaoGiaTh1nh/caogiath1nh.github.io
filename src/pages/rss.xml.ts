// RSS feed of published blog posts, emitted as /rss.xml at build time.
//
// Feed readers poll this file and announce any item whose <guid> they have not
// seen before. So each item's guid (its URL) must never change — keep post
// folder names stable — and <pubDate> is the publish date, never `updated`,
// or an edited post would resurface as new.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import data from '@/../data.json';
import { entryUrl, getPosts } from '@/lib/content';

export async function GET(context: APIContext) {
	const posts = await getPosts(); // published only (drafts excluded), newest first

	return rss({
		title: `${data.seo.siteName} — Blog`,
		description: data.seo.defaultDescription,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.published,
			// Same form as the canonical URL and the sitemap (trailing slash)
			link: entryUrl(post),
			categories: post.data.tags,
		})),
	});
}
