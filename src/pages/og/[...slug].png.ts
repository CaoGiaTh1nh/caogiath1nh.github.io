import type { APIRoute } from 'astro';
import { getAllPosts, getProjects, type Entry } from '@/lib/content';
import { ogImagePath, renderOgImage } from '@/lib/og';

// Only entries without a banner get a generated card; the rest share their banner
export async function getStaticPaths() {
	const entries: Entry[] = [...(await getAllPosts()), ...(await getProjects())];
	return entries
		.filter((entry) => !entry.data.banner)
		.map((entry) => ({
			params: { slug: ogImagePath(entry).replace(/^\/og\/|\.png$/g, '') },
			props: { entry },
		}));
}

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOgImage((props as { entry: Entry }).entry);
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
