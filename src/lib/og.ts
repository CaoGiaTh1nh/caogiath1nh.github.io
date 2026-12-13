// Share images (1200×630) for entries without a banner, drawn at build time.
// satori lays the card out as SVG with the text turned into paths, so the
// fonts must be static .woff files; sharp then turns the SVG into a PNG.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import data from '@/../data.json';
import { formatDate } from '@/lib/date';
import { entryUrl, shownDate, type Entry } from '@/lib/content';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

// Dark theme palette (globals.css)
const BG = '#1b1917';
const TEXT = '#ece5d8';
const MUTED = '#a89e8c';
const ACCENT = '#d79aa1';
const ACCENT_RGB = '215 154 161';
const BORDER = 'rgb(236 229 216 / 0.14)';
const TAG_BG = 'rgb(236 229 216 / 0.06)';

const require = createRequire(import.meta.url);
const fontFile = (pkg: string, file: string) => readFile(require.resolve(`${pkg}/files/${file}`));

type Font = Parameters<typeof satori>[1]['fonts'][number];
let fonts: Promise<Font[]> | undefined;

function loadFonts(): Promise<Font[]> {
	const face = async (name: string, pkg: string, file: string, weight: 400 | 700): Promise<Font> => ({
		name,
		data: await fontFile(pkg, file),
		weight,
		style: 'normal',
	});
	fonts ??= Promise.all([
		face('Geist', '@fontsource/geist', 'geist-latin-400-normal.woff', 400),
		face('Geist', '@fontsource/geist', 'geist-latin-700-normal.woff', 700),
		face('Geist', '@fontsource/geist', 'geist-vietnamese-400-normal.woff', 400),
		face('Geist', '@fontsource/geist', 'geist-vietnamese-700-normal.woff', 700),
		face('JetBrains Mono', '@fontsource/jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff', 400),
		face('JetBrains Mono', '@fontsource/jetbrains-mono', 'jetbrains-mono-latin-700-normal.woff', 700),
	]);
	return fonts;
}

// satori takes React-shaped objects; this builds them without React
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: Array<Node | string>): Node => ({
	type,
	props: { style, children: children.length === 1 ? children[0] : children },
});

/** Shrinks long titles so they fit in three lines */
const titleSize = (title: string) => (title.length <= 26 ? 76 : title.length <= 48 ? 64 : 54);

export const ogImagePath = (entry: Entry) => `/og${entryUrl(entry).replace(/\/$/, '')}.png`;

export async function renderOgImage(entry?: Entry): Promise<Buffer> {
	const { title, description, tags } = entry?.data ?? {
		title: data.seo.siteName,
		description: data.seo.defaultDescription,
		tags: ['CTF', 'Lập trình', 'Dự án'],
	};
	const eyebrow = entry?.collection === 'projects' ? 'Dự án' : 'Blog';
	const domain = new URL(import.meta.env.SITE ?? 'https://caogiath1nh.github.io').host;
	const mono = { fontFamily: 'JetBrains Mono' };

	const card = h(
		'div',
		{
			width: OG_WIDTH,
			height: OG_HEIGHT,
			boxSizing: 'border-box',
			display: 'flex',
			flexDirection: 'column',
			position: 'relative',
			padding: '64px 72px',
			background: BG,
			color: TEXT,
			fontFamily: 'Geist',
		},
		// Faded grid towards the right, the backdrop motif of the site
		h('div', {
			position: 'absolute',
			inset: 0,
			display: 'flex',
			backgroundImage: `linear-gradient(rgb(${ACCENT_RGB} / 0.09) 1px, transparent 1px), linear-gradient(90deg, rgb(${ACCENT_RGB} / 0.09) 1px, transparent 1px)`,
			backgroundSize: '48px 48px',
			maskImage: 'radial-gradient(ellipse at 85% 50%, black 0%, transparent 70%)',
		}),
		h('div', { position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, background: ACCENT }),
		h(
			'div',
			{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...mono },
			h('span', { fontSize: 34, fontWeight: 700 }, entry ? data.seo.siteName : domain),
			h('span', { fontSize: 20, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: ACCENT }, eyebrow),
		),
		h(
			'div',
			{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 900 },
			h('div', { fontSize: titleSize(title), lineHeight: 1.08, fontWeight: 700, marginBottom: 22, lineClamp: 3 }, title),
			h('div', { fontSize: 30, lineHeight: 1.4, color: MUTED, lineClamp: 2 }, description),
		),
		h(
			'div',
			{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 },
			h(
				'div',
				{ display: 'flex', flexWrap: 'wrap', gap: 12 },
				...tags.slice(0, 3).map((tag) =>
					h(
						'div',
						{ display: 'flex', ...mono, fontSize: 20, padding: '8px 16px', border: `1px solid ${BORDER}`, background: TAG_BG, borderRadius: 10, color: MUTED },
						h('span', { color: ACCENT, marginRight: 6 }, '#'),
						tag,
					),
				),
			),
			h('span', { ...mono, fontSize: 20, color: MUTED, whiteSpace: 'nowrap' }, entry ? `${formatDate(shownDate(entry))} · ${domain}` : 'GitHub Pages'),
		),
	);

	const svg = await satori(card as Parameters<typeof satori>[0], { width: OG_WIDTH, height: OG_HEIGHT, fonts: await loadFonts() });
	return sharp(Buffer.from(svg)).png().toBuffer();
}
