// Tells the browser how wide an image in a post is actually shown, so it picks
// the right file from the srcset Astro generates (image.layout in
// astro.config.mjs). Without it Astro assumes the image's own width (often
// 1900px+), and a desktop downloads far more than the 950px article column.
import { visit } from 'unist-util-visit';

const SIZES = '(min-width: 1000px) 950px, 100vw';

export default function rehypeImageSizes() {
	/** @param {import('hast').Root} tree */
	return (tree) => {
		visit(tree, 'element', (node) => {
			if (node.tagName === 'img' && !node.properties.sizes) node.properties.sizes = SIZES;
		});
	};
}
