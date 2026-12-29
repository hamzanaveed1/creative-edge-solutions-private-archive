// Blog posts are the .md files in src/content/blog. Add a file there and it appears on the site.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { services } from './data/services.js';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // What search results show. Keep it under about 60 characters.
    seoTitle: z.string().max(65),
    // The summary under the title, on the card and in search results.
    description: z.string().max(165),
    category: z.string(),
    // The service the post belongs to: it is linked from that service's page.
    service: z.enum(services.map((s) => s.slug) as [string, ...string[]]).optional(),
    // A name from src/data/photos.js.
    cover: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Position on the blog page; 1 is shown large at the top.
    order: z.number(),
    takeaways: z.array(z.string()),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { blog };
