import { defineCollection, type SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Markdown in src/content is versioned alongside the site.
// Dates:
//   published — when the post went out; metadata only (ordering, SEO, RSS pubDate)
//   updated   — last revision; the one date the site shows (falls back to published)
//
// Series: posts sharing a `series` name form one, in publish order.

const tags = z.array(z.string()).default([]);

const entrySchema = <Extra extends Record<string, z.ZodType>>(image: SchemaContext['image'], extra: Extra) =>
	z.object({
		title: z.string(),
		description: z.string(),
		published: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags,
		banner: z.union([z.url({ protocol: /^https$/ }), image()]).optional(),
		/** Hidden from production builds */
		draft: z.boolean().default(false),
		...extra,
	});

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: ({ image }) => entrySchema(image, { series: z.string().optional() }),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) => entrySchema(image, { url: z.url() }),
});

export const collections = { blog, projects };
