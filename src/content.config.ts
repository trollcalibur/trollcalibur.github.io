import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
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
		legacy,
	}),
});

// Pages fixes du site (ex. texte de la page d'accueil).
const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		author: z.string(),
		pubDate: z.coerce.date(),
	}),
});

export const collections = { blog, forum, pages };
