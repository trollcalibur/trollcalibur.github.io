import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { IDS_RUBRIQUES } from './rubriques';
import { IDS_SERIES } from './series';

// Trace de l'ancien site Drupal (numéro, type et titre du contenu d'origine)
const legacy = z
	.object({ nodeId: z.number(), type: z.string().optional(), title: z.string().optional() })
	.optional();

// Articles : travail d'écriture, de recherche, d'expérimentation. Publiés sous /blog/.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Auteur (pseudo, ex. « Golum »)
			author: z.string(),
			// Rubrique (identifiant, voir src/rubriques.ts) : obligatoire, une seule par article
			rubrique: z.enum(IDS_RUBRIQUES),
			// Série (identifiant, voir src/series.ts) : facultatif, pour les articles qui se suivent
			serie: z.enum(IDS_SERIES).optional(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Vignette choisie à la main (cartes et image d'aperçu), non affichée dans l'article.
			// Sans ce champ : dernière image du texte (voir vignette() dans src/utils.ts).
			vignette: z.optional(image()),
			// Contenu de qualité (ex. anciens « [RESUM] ») ; pas de signe visible pour l'instant
			featured: z.boolean().optional(),
			// Site personnel de l'auteur, toujours en ligne : lien affiché sous l'article
			authorSite: z.object({ name: z.string(), url: z.string().url() }).optional(),
			// Licence libre accordée par l'auteur (seulement si l'auteur l'a choisie : textes de Golum).
			// Sans ce champ : propriété de l'auteur, mention générale du pied de page.
			license: z.literal('CC BY-NC-SA 4.0').optional(),
			legacy,
		}),
});

// Archives du forum : sélection des meilleurs fils de discussion. Publiés sous /forum/.
// Le premier message est le texte, les réponses sont dans comments.json.
const forum = defineCollection({
	loader: glob({ base: './src/content/forum', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		author: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		// Rubrique de l'ancien forum (ex. « FAQ du GN »)
		category: z.string().optional(),
		// Rubrique des articles la plus proche (voir src/rubriques.ts) : relie le fil aux articles du même sujet
		rubrique: z.enum(IDS_RUBRIQUES).optional(),
		// Résumé soigné (ancien « [RESUM] ») ; pas de signe visible pour l'instant
		featured: z.boolean().optional(),
		legacy,
	}),
});

// Bibliothèque (collection « mediatheque », URL /bibliotheque/) : livres utiles à l'activité. Une fiche = la notice bibliographique
// (bloc book, complétée depuis une source ouverte) + l'avis d'époque (texte) + ses commentaires.
// Pas de liens marchands. Publiés sous /bibliotheque/.
const mediatheque = defineCollection({
	loader: glob({ base: './src/content/mediatheque', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Auteur de l'avis (pseudo sur l'ancien site)
			author: z.string(),
			pubDate: z.coerce.date(),
			featured: z.boolean().optional(),
			book: z
				.object({
					kind: z.enum(['livre', 'DVD', 'autre']).default('livre'),
					subtitle: z.string().optional(),
					creators: z.array(z.string()).default([]),
					publisher: z.string().optional(),
					year: z.number().optional(),
					pages: z.number().optional(),
					isbn: z.string().optional(),
					language: z.string().optional(),
					cover: image().optional(),
					// D'où viennent ces informations (ex. « Open Library, consulté le 05/12/2026 »)
					source: z.string(),
				})
				.optional(),
			legacy,
		}),
});

// Pages fixes du site (ex. accueil.md : « Si vous avez manqué le début », page /si-vous-avez-manque-le-debut/).
const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		author: z.string(),
		pubDate: z.coerce.date(),
	}),
});

export const collections = { blog, forum, mediatheque, pages };
