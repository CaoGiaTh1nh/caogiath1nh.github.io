// Turns links to video files into inline <video> players at build time.
//
// GitHub READMEs embed videos as bare `user-attachments/assets/<uuid>` links
// (no file extension), which a markdown renderer outputs as a plain <a>.
// Only text links are converted: a link wrapping an image stays a link.
import { visit } from 'unist-util-visit';

const VIDEO_HREF = /user-attachments\/assets|\.(mp4|webm|mov)$/i;

/** @param {import('hast').ElementContent} node */
const isTextOnly = (node) => node.type === 'text';

export default function rehypeVideoEmbed() {
	/** @param {import('hast').Root} tree */
	return (tree) => {
		visit(tree, 'element', (node) => {
			if (node.tagName !== 'a') return;
			const href = node.properties?.href;
			if (typeof href !== 'string' || !VIDEO_HREF.test(href)) return;
			if (!node.children.every(isTextOnly)) return;

			node.tagName = 'video';
			node.properties = {
				src: href,
				controls: true,
				playsInline: true,
				className: ['w-full', 'rounded-lg', 'my-4', 'shadow-sm'],
			};
			node.children = [];
		});
	};
}
