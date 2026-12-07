import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
        }),
      )
      .min(1),
  }),
});

// Fiches DiastasisClub Experts. Format : src/content/experts/README.md.
// Le dossier ne contient aucune fiche tant qu’une personne n’a pas rejoint.
const experts = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experts' }),
  schema: z.object({
    name: z.string().trim().min(1),
    profession: z.string().trim().min(1),
    specialty: z.string().trim().min(1),
    location: z.string().trim().min(1),
    photo: z
      .string()
      .trim()
      .min(1)
      .refine(
        (value) =>
          (value.startsWith('/') && !value.startsWith('//')) || value.startsWith('https://'),
        'Chemin du site (/...) ou URL https.',
      )
      .optional(),
    bio: z.string().trim().min(1),
    url: z
      .string()
      .url()
      .refine((value) => value.startsWith('https://'), 'Le lien doit commencer par https://.')
      .optional(),
    joined: z.coerce.date(),
  }),
});

export const collections = { articles, experts };
