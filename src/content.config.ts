import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Auteur (pseudo, ex. « Golum »)
			author: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Trace de l'ancien site Drupal (numéro de node d'origine)
			legacy: z
				.object({ nodeId: z.number(), type: z.string().optional(), title: z.string().optional() })
				.optional(),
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

export const collections = { blog, pages };
