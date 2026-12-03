import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { NOMS_CATEGORIES } from './config';

// Chaque fichier .md du dossier src/content/articles devient un article.
// Les fichiers dont le nom commence par _ (comme _modele-article.md) sont ignorés.
const articles = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/articles' }),
  schema: z.object({
    titre: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    categorie: z.enum(NOMS_CATEGORIES),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { articles };
