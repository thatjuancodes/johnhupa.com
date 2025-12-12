import { defineCollection, z } from "astro:content";

const works = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    image: z.string(),
    location: z.string(),
    category: z.string(),
    year: z.number(),
  }),
});

const events = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.string(),
    location: z.string(),
    description: z.string(),
    cta: z.string().optional(),
  }),
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    cover: z.string(),
    tags: z.array(z.string()),
    pubDate: z.date(),
  }),
});

export const collections = { works, events, blog };
