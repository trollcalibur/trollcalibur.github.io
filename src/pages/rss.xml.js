import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { displayTitle } from '../utils';

// Flux commun aux articles, aux archives du forum et à la bibliothèque, du plus récent au plus ancien.
export async function GET(context) {
	const items = [
		...(await getCollection('blog')).map((p) => ({ ...p.data, title: displayTitle(p.data), link: `/blog/${p.id}/` })),
		...(await getCollection('forum')).map((p) => ({
			...p.data,
			title: `[Forum] ${displayTitle(p.data)}`,
			link: `/forum/${p.id}/`,
		})),
		...(await getCollection('mediatheque')).map((p) => ({
			...p.data,
			title: `[Bibliothèque] ${displayTitle(p.data)}`,
			link: `/bibliotheque/${p.id}/`,
		})),
	].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: items.map(({ title, description, pubDate, author, link }) => ({ title, description, pubDate, author, link })),
	});
}
