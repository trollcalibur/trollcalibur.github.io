// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// Dates des contenus pour la sitemap (<lastmod>) : updatedDate, sinon pubDate, lues dans le frontmatter.
// Dossier de contenu → préfixe d'URL publié.
const RUBRIQUES_CONTENU = { blog: '/blog/', forum: '/forum/', mediatheque: '/bibliotheque/' };
const datesContenus = new Map();
for (const [dossier, prefixe] of Object.entries(RUBRIQUES_CONTENU)) {
	for (const slug of readdirSync(`./src/content/${dossier}`)) {
		let texte;
		try {
			texte = readFileSync(`./src/content/${dossier}/${slug}/index.md`, 'utf8');
		} catch {
			continue;
		}
		const frontmatter = texte.split(/^---$/m)[1] ?? '';
		const date = (champ) => frontmatter.match(new RegExp(`^${champ}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1];
		const valeur = date('updatedDate') ?? date('pubDate');
		if (valeur && !Number.isNaN(Date.parse(valeur))) datesContenus.set(`${prefixe}${slug}/`, new Date(valeur));
	}
}

// https://astro.build/config
export default defineConfig({
	site: 'https://trollcalibur.github.io',
	integrations: [
		mdx(),
		sitemap({
			serialize(item) {
				const date = datesContenus.get(new URL(item.url).pathname);
				if (date) item.lastmod = date.toISOString();
				return item;
			},
		}),
	],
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
