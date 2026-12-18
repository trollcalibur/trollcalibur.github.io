// Données structurées schema.org (JSON-LD) des pages, lues par les moteurs de recherche.
// Insérées dans l'en-tête par BaseHead (prop jsonLd). L'image d'aperçu (og:image) est ajoutée
// automatiquement par BaseHead aux entités qui n'en ont pas.
import { SITE_DESCRIPTION, SITE_TAGLINE, SITE_TITLE } from './consts';
import { urlAuteur } from './utils';

const SITE = 'https://trollcalibur.github.io';
const url = (chemin: string) => new URL(chemin, SITE).href;

type Entite = Record<string, unknown>;

const editeur: Entite = { '@type': 'Organization', '@id': `${SITE}/#trollcalibur`, name: SITE_TITLE, url: `${SITE}/` };

// Texte brut à partir du Markdown (pour les champs « text » du forum)
const texteBrut = (md: string) =>
	md
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, '')
		.replace(/[*_#>`~|]/g, '')
		.replace(/\\(.)/g, '$1')
		.replace(/\n{3,}/g, '\n\n')
		.trim();

interface Commentaire {
	author: string;
	date: string;
	text: string;
}

// Accueil : le site lui-même et son éditeur
export const jsonLdSite = (): Entite[] => [
	{
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE}/#site`,
		name: SITE_TITLE,
		alternateName: `${SITE_TITLE} | ${SITE_TAGLINE}`,
		description: SITE_DESCRIPTION,
		url: `${SITE}/`,
		inLanguage: 'fr-FR',
		publisher: { '@id': editeur['@id'] },
	},
	{ '@context': 'https://schema.org', ...editeur, logo: url('/favicon.ico') },
];

// Article du blog
export const jsonLdArticle = (a: {
	chemin: string;
	title: string;
	description: string;
	author: string;
	pubDate: Date;
	updatedDate?: Date;
	license?: string;
}): Entite => ({
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: a.title,
	description: a.description,
	url: url(a.chemin),
	mainEntityOfPage: url(a.chemin),
	inLanguage: 'fr-FR',
	datePublished: a.pubDate.toISOString(),
	dateModified: (a.updatedDate ?? a.pubDate).toISOString(),
	author: { '@type': 'Person', name: a.author, url: url(urlAuteur(a.author)) },
	publisher: editeur,
	isAccessibleForFree: true,
	...(a.license === 'CC BY-NC-SA 4.0' && { license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr' }),
});

// Fil d'Ariane d'un article (« Articles › Rubrique › titre », déjà affiché au-dessus du titre)
export const jsonLdFilAriane = (etapes: { nom: string; chemin?: string }[]): Entite => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: etapes.map((e, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: e.nom,
		...(e.chemin && { item: url(e.chemin) }),
	})),
});

// Fil des archives du forum : premier message + réponses
export const jsonLdForum = (f: {
	chemin: string;
	title: string;
	author: string;
	pubDate: Date;
	body?: string;
	reponses: Commentaire[];
}): Entite => ({
	'@context': 'https://schema.org',
	'@type': 'DiscussionForumPosting',
	headline: f.title,
	text: texteBrut(f.body ?? ''),
	url: url(f.chemin),
	mainEntityOfPage: url(f.chemin),
	inLanguage: 'fr-FR',
	datePublished: f.pubDate.toISOString(),
	author: { '@type': 'Person', name: f.author },
	commentCount: f.reponses.length,
	comment: f.reponses.map((r) => ({
		'@type': 'Comment',
		author: { '@type': 'Person', name: r.author },
		datePublished: new Date(r.date).toISOString(),
		text: texteBrut(r.text),
	})),
});

// Fiche de la bibliothèque : le livre (notice) présenté par la page
export const jsonLdLivre = (l: {
	chemin: string;
	title: string;
	description: string;
	book?: {
		kind: 'livre' | 'DVD' | 'autre';
		subtitle?: string;
		creators: string[];
		publisher?: string;
		year?: number;
		pages?: number;
		isbn?: string;
		language?: string;
	};
}): Entite => {
	const b = l.book;
	const type = b?.kind === 'DVD' ? 'Movie' : b?.kind === 'autre' ? 'CreativeWork' : 'Book';
	return {
		'@context': 'https://schema.org',
		'@type': type,
		name: l.title,
		...(b?.subtitle && { alternativeHeadline: b.subtitle }),
		description: l.description,
		url: url(l.chemin),
		mainEntityOfPage: url(l.chemin),
		...(b && b.creators.length > 0 && { author: b.creators.map((name) => ({ '@type': 'Person', name })) }),
		...(b?.publisher && { publisher: { '@type': 'Organization', name: b.publisher } }),
		...(b?.year && { datePublished: String(b.year) }),
		...(type === 'Book' && b?.pages && { numberOfPages: b.pages }),
		...(type === 'Book' && b?.isbn && { isbn: b.isbn }),
		...(b?.language && { inLanguage: b.language }),
	};
};
