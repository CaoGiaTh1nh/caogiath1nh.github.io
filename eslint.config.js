import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['dist/', '.astro/', 'src/content/']),

	js.configs.recommended,
	tseslint.configs.recommended,
	astro.configs.recommended,

	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
	},
	{
		files: ['**/*.ts', '**/*.astro'],
		rules: { 'no-undef': 'off' },
	},
]);
