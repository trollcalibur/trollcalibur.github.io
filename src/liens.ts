// Maillage interne, calculé à chaque construction du site (aucune saisie manuelle) :
// - « À lire aussi » : articles de la même rubrique (hors série en cours) ;
// - archives du forum ↔ articles : fils et articles de la même rubrique (champ `rubrique` des fils).
// Classement : mots en commun dans le titre et la description, les mots rares comptant davantage
// (un mot présent dans peu de contenus pèse plus lourd que « cuir » ou « latex »),
// puis contenus de qualité (featured), puis les plus récents.
import type { CollectionEntry } from 'astro:content';

type Contenu = CollectionEntry<'blog'> | CollectionEntry<'forum'>;

// Mots trop courants pour rapprocher deux contenus (les mots de moins de 4 lettres sont déjà ignorés)
const MOTS_VIDES = new Set(
	`avec pour dans plus sans comme sont leur leurs tout tous toute toutes entre mais aussi tres bien etre avoir
	fait faire cette celui celle quel quelle quels quelles quand comment depuis chez vers sous selon ainsi encore puis donc alors
	meme autre autres notre votre vous nous elle elles part version partie facon trollcalibur forum membres communaute
	conseils astuces article articles simple facile`
		.split(/\s+/)
		.filter(Boolean),
);

const mots = (texte: string) =>
	new Set(
		texte
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLowerCase()
			.split(/[^a-z0-9]+/)
			.filter((m) => m.length >= 4 && !MOTS_VIDES.has(m))
			// pluriels simples : « armures » = « armure », « chevaux » ≈ « cheval » non traité
			.map((m) => (m.length > 4 && /[sx]$/.test(m) ? m.slice(0, -1) : m)),
	);

const cleContenu = (c: Contenu) => `${c.collection}/${c.id}`;
const cacheMots = new Map<string, Set<string>>();
const motsDe = (c: Contenu) => {
	const cle = cleContenu(c);
	if (!cacheMots.has(cle)) cacheMots.set(cle, mots(`${c.data.title} ${c.data.description}`));
	return cacheMots.get(cle)!;
};

// Poids d'un mot : log(N / nombre de contenus où il apparaît)
const poids = (corpus: Contenu[]) => {
	const frequence = new Map<string, number>();
	for (const c of corpus) for (const m of motsDe(c)) frequence.set(m, (frequence.get(m) ?? 0) + 1);
	return (m: string) => Math.log(corpus.length / (frequence.get(m) ?? 1));
};

const classer = <T extends Contenu>(
	source: Contenu,
	candidats: T[],
	corpus: Contenu[],
	nombre: number,
	exigerMotCommun = false,
): T[] => {
	const p = poids(corpus);
	const motsSource = motsDe(source);
	const score = (c: Contenu) => [...motsDe(c)].filter((m) => motsSource.has(m)).reduce((s, m) => s + p(m), 0);
	return candidats
		.map((c) => ({ c, s: score(c) }))
		.filter(({ s }) => !exigerMotCommun || s > 0)
		.sort(
			(a, b) =>
				b.s - a.s ||
				Number(!!b.c.data.featured) - Number(!!a.c.data.featured) ||
				b.c.data.pubDate.valueOf() - a.c.data.pubDate.valueOf() ||
				a.c.id.localeCompare(b.c.id),
		)
		.slice(0, nombre)
		.map(({ c }) => c);
};

// Articles d'une série, dans l'ordre (date, puis titre)
export const articlesSerie = (article: CollectionEntry<'blog'>, articles: CollectionEntry<'blog'>[]) =>
	article.data.serie
		? articles
				.filter((a) => a.data.serie === article.data.serie)
				.sort(
					(a, b) =>
						a.data.pubDate.valueOf() - b.data.pubDate.valueOf() ||
						a.data.title.localeCompare(b.data.title, 'fr', { numeric: true }),
				)
		: [];

// « À lire aussi » : 4 articles de la même rubrique, hors article lu et hors articles de sa série
export const aLireAussi = (
	article: CollectionEntry<'blog'>,
	articles: CollectionEntry<'blog'>[],
	fils: CollectionEntry<'forum'>[],
	nombre = 4,
) =>
	classer(
		article,
		articles.filter(
			(a) =>
				a.id !== article.id &&
				a.data.rubrique === article.data.rubrique &&
				!(article.data.serie && a.data.serie === article.data.serie),
		),
		[...articles, ...fils],
		nombre,
	);

// « Dans les archives du forum » : jusqu'à 3 fils de la même rubrique ayant au moins un mot en commun avec l'article
export const filsPourArticle = (
	article: CollectionEntry<'blog'>,
	articles: CollectionEntry<'blog'>[],
	fils: CollectionEntry<'forum'>[],
	nombre = 3,
) =>
	classer(
		article,
		fils.filter((f) => f.data.rubrique === article.data.rubrique),
		[...articles, ...fils],
		nombre,
		true,
	);

// « Articles sur le même sujet » : 4 articles de la rubrique du fil
export const articlesPourFil = (
	fil: CollectionEntry<'forum'>,
	articles: CollectionEntry<'blog'>[],
	fils: CollectionEntry<'forum'>[],
	nombre = 4,
) =>
	fil.data.rubrique
		? classer(
				fil,
				articles.filter((a) => a.data.rubrique === fil.data.rubrique),
				[...articles, ...fils],
				nombre,
			)
		: [];
