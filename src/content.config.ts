import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedText = z.object({
  ro: z.string(),
  en: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().default(100),
      category: z.enum(['exhibition', 'phd', 'workshop', 'sketch']),
      year: z.string().optional(),
      location: localizedText.optional(),
      title: localizedText,
      medium: localizedText.optional(),
      summary: localizedText.optional(),
      cover: image(),
      coverPosition: z.string().optional(),
      images: z.array(
        z.object({
          src: image(),
          alt: localizedText.optional(),
          caption: localizedText.optional(),
        }),
      ),
    }),
});

export const collections = { projects };
