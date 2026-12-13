// Page scroll lock shared by every overlay (mobile menu, search, TOC panel).
// Each overlay holds its own key, so closing one never unlocks the page while
// another is still open.
const holders = new Set<string>();

function apply() {
	document.documentElement.classList.toggle('page-scroll-locked', holders.size > 0);
}

export function lockScroll(key: string) {
	holders.add(key);
	apply();
}

export function unlockScroll(key: string) {
	holders.delete(key);
	apply();
}

/** A navigation swaps in a page whose overlays all start closed. */
document.addEventListener('astro:page-load', () => {
	holders.clear();
	apply();
});
