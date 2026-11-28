import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';
import { imageNames } from './site.config';

const image = z.enum(imageNames);
const link = z.object({ label: z.string().min(1), href: z.string().min(1) });

// A page is a list of sections. Add, remove or reorder them in the page's frontmatter.
const section = z.discriminatedUnion('type', [
  z.object({ type: z.literal('hero'), headline: z.string(), subhead: z.string().optional(), image: image.optional(), cta: link.optional() }),
  z.object({ type: z.literal('richText'), heading: z.string().optional(), image: image.optional() }), // renders the page body
  z.object({ type: z.literal('serviceCards'), heading: z.string(), intro: z.string().optional(), detail: z.boolean().optional() }), // detail: show the full text as expandable sections
  z.object({ type: z.literal('priceList'), heading: z.string(), intro: z.array(z.string()).optional(), cta: link.optional(), note: z.string().optional() }),
  z.object({ type: z.literal('quote'), heading: z.string().optional(), text: z.string(), source: z.string().optional() }),
  z.object({ type: z.literal('gallery'), heading: z.string().optional(), images: z.array(image).min(1) }),
  z.object({ type: z.literal('contact'), heading: z.string(), intro: z.string().optional() }),
]);

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string().max(200), sections: z.array(section).min(1) }),
});

const therapies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/therapies' }),
  schema: z.object({ title: z.string(), detailTitle: z.string().optional(), summary: z.string(), order: z.number(), image: image.optional() }),
});

// Build fails if any price is missing its amount or label.
const prices = defineCollection({
  loader: file('./src/content/prices.json'),
  schema: z.object({
    order: z.number(), // position in the list
    group: z.string().min(1), // e.g. 'In person sessions'; prices are listed under these headings
    label: z.string().min(1),
    price: z.number().positive(),
    duration: z.string().min(1),
    note: z.string().optional(),
  }),
});

export const collections = { pages, therapies, prices };
