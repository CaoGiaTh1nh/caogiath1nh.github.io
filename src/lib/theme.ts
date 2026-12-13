// Colour theme. The site palette follows the `.light` class on <html>; code
// blocks follow `data-theme`, whose values are the Expressive Code theme names
// (astro.config.mjs reads CODE_THEMES from here too).
//
// BaseLayout has an inline copy of `resolveTheme` that runs before first
// paint — it cannot import modules. Keep the two in step.

export type Theme = 'dark' | 'light';

export const CODE_THEMES = { dark: 'dark-plus', light: 'one-light' } as const;
/** Page background of each theme (globals.css), for the mobile browser bar */
export const THEME_COLORS = { dark: '#110d1d', light: '#f7f4ff' } as const;
export const THEME_STORAGE_KEY = 'theme';

const lightQuery = () => window.matchMedia('(prefers-color-scheme: light)');

/** The visitor's explicit choice, if they ever made one. */
export function storedTheme(): Theme | null {
	try {
		const value = localStorage.getItem(THEME_STORAGE_KEY);
		return value === 'light' || value === 'dark' ? value : null;
	} catch {
		return null;
	}
}

/** Explicit choice first, otherwise the OS preference. */
export function resolveTheme(): Theme {
	return storedTheme() ?? (lightQuery().matches ? 'light' : 'dark');
}

/** Paint `theme` onto a document root (the live one or an incoming one). */
export function paintTheme(root: HTMLElement, theme: Theme) {
	root.classList.toggle('light', theme === 'light');
	root.setAttribute('data-theme', CODE_THEMES[theme]);
	root.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

/** Apply and remember an explicit choice. */
export function chooseTheme(theme: Theme) {
	paintTheme(document.documentElement, theme);
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Storage blocked (private mode): the choice still applies to this page
	}
}

/** Follow OS theme changes for as long as the visitor has not chosen one. */
export function followSystemTheme() {
	lightQuery().addEventListener('change', () => {
		if (!storedTheme()) paintTheme(document.documentElement, resolveTheme());
	});
}
