// Shifts every markdown heading down one level (# → h2, ## → h3, …).
//
// The page layout already renders the post title as the only <h1>; writeups
// that start their sections with `#` would otherwise add more. h6 stays h6.
// markdown.css keeps each level looking like the one it replaced.
import { visit } from 'unist-util-visit';

const HEADING = /^h([1-5])$/;

export default function rehypeDemoteHeadings() {
	/** @param {import('hast').Root} tree */
	return (tree) => {
		visit(tree, 'element', (node) => {
			const match = HEADING.exec(node.tagName);
			if (match) node.tagName = `h${Number(match[1]) + 1}`;
		});
	};
}
