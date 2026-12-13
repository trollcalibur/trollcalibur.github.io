import type { ImageMetadata } from 'astro';

// Titre affiché. Point unique pour signaler un jour les contenus mis en avant (featured) :
// pour l'instant, aucun symbole (décision de Golum du 05/12/2026).
export const displayTitle = (data: { title: string; featured?: boolean }) => data.title;

// Vignette d'un article : son heroImage s'il en a une, sinon la première image citée dans le texte
// (format Markdown « ![…](./images/fichier.jpg) »). Les articles sans image n'ont pas de vignette.
const imagesArticles = import.meta.glob<{ default: ImageMetadata }>(
	'./content/blog/*/images/*.{jpg,JPG,jpeg,JPEG,png,PNG,gif,GIF,webp}',
	{ eager: true },
);

export const vignette = (post: {
	id: string;
	body?: string;
	data: { heroImage?: ImageMetadata };
}): ImageMetadata | undefined => {
	if (post.data.heroImage) return post.data.heroImage;
	const trouve = post.body?.match(/!\[[^\]]*\]\(<?\.\/images\/([^)>\s]+)/);
	if (!trouve) return undefined;
	let fichier = trouve[1];
	try {
		fichier = decodeURI(fichier);
	} catch {}
	return imagesArticles[`./content/blog/${post.id}/images/${fichier}`]?.default;
};

// Pagination de la liste des articles : page 1 sur /blog/, les suivantes sur /blog/page/N/
export const ARTICLES_PAR_PAGE = 24;
// Archives du forum : /forum/, puis /forum/page/N/ (défilement infini)
export const FILS_PAR_PAGE = 30;

// base : '/blog/' pour tous les articles, '/rubriques/<id>/' pour une rubrique
export const paginer = <T>(elements: T[], numero: number, parPage: number, base = '/blog/') => {
	const urlPage = (n: number) => (n === 1 ? base : `${base}page/${n}/`);
	const nbPages = Math.max(Math.ceil(elements.length / parPage), 1);
	const debut = (numero - 1) * parPage;
	return {
		data: elements.slice(debut, debut + parPage),
		start: debut,
		end: Math.min(debut + parPage, elements.length) - 1,
		size: parPage,
		total: elements.length,
		currentPage: numero,
		lastPage: nbPages,
		url: {
			current: urlPage(numero),
			prev: numero > 1 ? urlPage(numero - 1) : undefined,
			next: numero < nbPages ? urlPage(numero + 1) : undefined,
			first: urlPage(1),
			last: urlPage(nbPages),
		},
	};
};

// Pages auteurs (articles uniquement, pas le forum ni la bibliothèque) : /auteurs/<pseudo>/
export const slugAuteur = (auteur: string) =>
	auteur
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export const urlAuteur = (auteur: string) => `/auteurs/${slugAuteur(auteur)}/`;
