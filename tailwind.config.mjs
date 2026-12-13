import typography from '@tailwindcss/typography';

const withAlpha = (name) => ({ opacityValue }) =>
	opacityValue === undefined || opacityValue.startsWith('var(')
		? `var(${name})`
		: `color-mix(in srgb, var(${name}) calc(${opacityValue} * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,mjs,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['Geist Variable', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono Variable', 'monospace'],
			},

			spacing: {
				header: '80px',
				footer: '130px',
			},

			colors: {
				background: withAlpha('--color-background'),
				surface: withAlpha('--color-surface'),
				raised: withAlpha('--color-raised'),
				text: withAlpha('--color-text'),
				border: withAlpha('--color-border'),
				link: withAlpha('--color-link'),
				tag: withAlpha('--color-tag'),
				shadow: withAlpha('--color-shadow'),
				blue: withAlpha('--color-blue'),
				green: withAlpha('--color-green'),
				yellow: withAlpha('--color-yellow'),
				purple: withAlpha('--color-purple'),
				red: withAlpha('--color-red'),
			},

			/* Centralized typography overrides for @tailwindcss/typography plugin */
			typography: ({ theme }) => ({
				DEFAULT: {
					css: {
						color: 'var(--text-main)',
						maxWidth: 'none',
						'--tw-prose-body': 'var(--text-main)',
						'--tw-prose-headings': 'var(--text-main)',
						'--tw-prose-lead': 'var(--text-main)',
						'--tw-prose-links': 'var(--color-link)',
						'--tw-prose-bold': 'var(--text-main)',
						'--tw-prose-counters': 'var(--text-muted)',
						'--tw-prose-bullets': 'var(--text-muted)',
						'--tw-prose-hr': 'var(--color-border)',
						'--tw-prose-quotes': 'var(--text-muted)',
						'--tw-prose-quote-borders': 'var(--color-border)',
						'--tw-prose-captions': 'var(--text-muted)',
						'--tw-prose-code': 'var(--text-main)',
						'--tw-prose-pre-code': 'var(--text-main)',
						'--tw-prose-pre-bg': 'var(--color-surface)',
						'--tw-prose-th-borders': 'var(--color-border)',
						'--tw-prose-td-borders': 'var(--color-border)',
						'code::before': { content: 'none !important' },
						'code::after': { content: 'none !important' },
						a: {
							color: 'var(--color-link)',
							textDecoration: 'underline',
							textUnderlineOffset: '4px',
							'&:hover': { color: 'var(--color-link)' },
						},
						p: {
							color: 'var(--text-main)',
							fontSize: theme('fontSize.base')[0],
							textAlign: 'left',
							'@screen lg': {
								fontSize: '1.125rem',
								textAlign: 'justify',
							},
						},
						strong: {
							color: 'var(--text-main)',
							fontWeight: theme('fontWeight.bold'),
						},
						em: {
							color: 'var(--text-main)',
							fontStyle: 'italic',
						},
						code: {
							color: 'var(--text-main)',
							backgroundColor: 'var(--color-tag)',
							borderRadius: theme('borderRadius.md'),
							paddingLeft: theme('spacing.2'),
							paddingRight: theme('spacing.2'),
							paddingTop: '2px',
							paddingBottom: '2px',
						},
						li: {
							color: 'var(--text-main)',
							fontSize: theme('fontSize.base')[0],
							'@screen lg': {
								fontSize: '1.125rem',
							},
						},
						hr: {
							borderColor: 'var(--color-border)',
							borderWidth: '0',
							height: '1px',
							backgroundColor: 'var(--color-border)',
						},
						img: {
							borderRadius: theme('borderRadius.DEFAULT'),
							maxWidth: '100%',
							height: 'auto',
						},
						video: {
							width: '100%',
							borderRadius: theme('borderRadius.DEFAULT'),
							marginTop: theme('spacing.4'),
							marginBottom: theme('spacing.4'),
						},
						table: {
							width: '100%',
							borderCollapse: 'collapse',
							borderColor: 'var(--color-border)',
							borderWidth: '1px',
							marginTop: theme('spacing.8'),
							marginBottom: theme('spacing.8'),
							fontSize: '0.9rem',
							'@screen lg': {
								fontSize: '1rem',
							},
						},
						th: {
							color: 'var(--text-main)',
							backgroundColor: 'var(--color-tag)',
							fontWeight: theme('fontWeight.semibold'),
							paddingLeft: theme('spacing.4'),
							paddingRight: theme('spacing.4'),
							paddingTop: theme('spacing.2'),
							paddingBottom: theme('spacing.2'),
							borderWidth: '1px',
							borderColor: 'var(--color-border)',
						},
						td: {
							color: 'var(--text-main)',
							backgroundColor: 'var(--color-surface)',
							paddingLeft: theme('spacing.4'),
							paddingRight: theme('spacing.4'),
							paddingTop: theme('spacing.2'),
							paddingBottom: theme('spacing.2'),
							borderWidth: '1px',
							borderColor: 'var(--color-border)',
						},
						blockquote: {
							color: 'var(--text-muted)',
							borderLeftColor: 'var(--color-border)',
							fontStyle: 'italic',
						},
						pre: {
							backgroundColor: 'var(--color-surface)',
							color: 'var(--text-main)',
							borderRadius: theme('borderRadius.md'),
						},
						'pre code': {
							backgroundColor: 'transparent',
							padding: '0',
						},
					},
				},
				invert: {
					css: {
						color: 'var(--text-main)',
						a: { color: 'var(--color-link)' },
						code: { backgroundColor: 'var(--color-tag)' },
					},
				},
			}),
		},
	},
	plugins: [
		typography,
	],
}
