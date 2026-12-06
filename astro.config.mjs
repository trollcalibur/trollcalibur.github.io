// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://trollcalibur.github.io',
	integrations: [mdx(), sitemap()],
	// La médiathèque est devenue la bibliothèque (06/12/2026) : les anciennes adresses redirigent
	redirects: {
		'/mediatheque': '/bibliotheque',
		'/mediatheque/[...slug]': '/bibliotheque/[...slug]',
	},
	fonts: [
		// Thème « La Forge » : polices Alegreya, téléchargées au build et servies par le site
		{
			provider: fontProviders.fontsource(),
			name: 'Alegreya SC',
			cssVariable: '--font-titre',
			weights: [700, 800],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Alegreya',
			cssVariable: '--font-lecture',
			weights: [400, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Alegreya Sans',
			cssVariable: '--font-texte',
			weights: [400, 500, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
	],
});
