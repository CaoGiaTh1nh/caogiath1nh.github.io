// @ts-check
import { defineConfig } from 'astro/config';
import astroExpressiveCode from 'astro-expressive-code';
import sitemap from "@astrojs/sitemap";
import remarkGithubBlockquoteAlert from 'remark-github-blockquote-alert';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import icon from 'astro-icon';
import { unified } from '@astrojs/markdown-remark';
import rehypeVideoEmbed from './src/plugins/rehype-video-embed.mjs';
import rehypeDemoteHeadings from './src/plugins/rehype-demote-headings.mjs';
import rehypeImageSizes from './src/plugins/rehype-image-sizes.mjs';
import { CODE_THEMES } from './src/lib/theme.ts';

// https://astro.build/config
export default defineConfig({
    // Astro 7 defaults to JSX whitespace rules; keep the v5 HTML output
    compressHTML: true,
    site: 'https://caogiath1nh.github.io',
    trailingSlash: 'always',
    vite: {
        build: {
            cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
        },
    },
    integrations: [
        // Icons are inlined at build time. Local ones live in src/icons/.
        icon({
            include: {
                'fa6-solid': ['arrow-right', 'arrow-left', 'hashtag', 'bars', 'layer-group'],
                'fa6-regular': ['calendar', 'hourglass'],
                'fa7-solid': ['magnifying-glass', 'moon'],
                feather: ['search', 'x'],
            },
        }),
        sitemap({
            filter: (page) => !page.includes('/404'),
        }),
        astroExpressiveCode({
            themes: [CODE_THEMES.dark, CODE_THEMES.light],
            styleOverrides: {
                borderRadius: '0.5rem',
                codeFontFamily: "'JetBrains Mono Variable', monospace",
                frames: {
                    shadowColor: 'transparent',
                }
            }
        })
    ],
    image: {
        service: {
            entrypoint: 'astro/assets/services/sharp'
        },
        // Every image gets a srcset, so phones stop downloading desktop-sized files.
        // Sized for the 950px article column at 1x and 2x.
        layout: 'constrained',
        breakpoints: [640, 960, 1280, 1920],
    },
    markdown: {
        // remark/rehype pipeline (Astro 7 defaults to the Sätteri processor)
        processor: unified({
            smartypants: true,
            gfm: true,
            remarkPlugins: [
                remarkGithubBlockquoteAlert,
            ],
            rehypePlugins: [
                rehypeDemoteHeadings,
                rehypeSlug,
                [
                    rehypeAutolinkHeadings, {
                        behavior: 'append',
                        properties: {
                            className: ['anchor-link'],
                            ariaHidden: 'true',
                            tabIndex: -1
                        },
                    }
                ],
                [
                    rehypeExternalLinks, {
                        target: '_blank',
                        rel: ['noopener', 'noreferrer']
                    }
                ],
                rehypeVideoEmbed,
                rehypeImageSizes,
            ]
        }),
    }
});
