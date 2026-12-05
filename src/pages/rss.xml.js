import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

// Flux commun aux articles et aux archives du forum, du plus récent au plus ancien.
export async function GET(context) {
	const items = [
		...(await getCollection('blog')).map((p) => ({ ...p.data, link: `/blog/${p.id}/` })),
		...(await getCollection('forum')).map((p) => ({
			...p.data,
			title: `[Forum] ${p.data.title}`,
			link: `/forum/${p.id}/`,
		})),
	].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: items.map(({ title, description, pubDate, author, link }) => ({ title, description, pubDate, author, link })),
	});
}
