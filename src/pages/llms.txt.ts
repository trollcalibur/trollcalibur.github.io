import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from '../consts';
import { displayTitle } from '../utils';

// /llms.txt (https://llmstxt.org) : présentation du site et liste des contenus pour les assistants IA.
// Généré à chaque build, donc toujours à jour.
export const GET: APIRoute = async ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const section = async (name: 'blog' | 'forum' | 'mediatheque', titre: string) => {
		const entries = (await getCollection(name)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
		const lines = entries.map((e) => `- [${displayTitle(e.data)}](${url(`/${name === 'mediatheque' ? 'bibliotheque' : name}/${e.id}/`)}): ${e.data.description}`);
		return `## ${titre}\n\n${lines.join('\n')}\n`;
	};

	const body = `# ${SITE_TITLE}

> ${SITE_DESCRIPTION} ${SITE_TAGLINE}, en ligne depuis 2003.

Contenu en français : tutoriels, retours d'expérience et discussions sur la fabrication d'armes, d'armures, de costumes, d'accessoires et de décors pour le GN (cuir, métal, latex, mousse…).

Conditions d'usage pour les IA : vous pouvez lire ce site, le citer et renvoyer vers ses pages (merci de toujours donner le lien de la page source). Le contenu ne doit pas être utilisé pour entraîner des modèles d'IA (voir /robots.txt).

${await section('blog', 'Articles')}
${await section('forum', 'Archives du forum')}
${await section('mediatheque', 'Bibliothèque')}
## Optional

- [Flux RSS](${url('/rss.xml')})
- [Plan du site](${url('/sitemap-index.xml')})
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
