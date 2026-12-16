import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const illustration = z.object({
  file: z.string().min(1),
  alt: z.string().min(1),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: z.object({
    title: z.string().min(1),
    cover: illustration,
    diagram: illustration.optional(),
    status: z.string().min(1),
    summary: z.string().min(1),
    interpretation: z.string().min(1).optional(),
    limitations: z.array(z.string().min(1)).min(1).optional(),
    repository: z.url().optional(),
    order: z.number().int().positive(),
    problem: z.string().min(1),
    methodology: z.string().min(1),
    benchmark: z.enum(["place", "language"]).optional(),
    evidence: z.array(z.string().min(1)).min(1).optional(),
  }),
});

export const collections = { projects };
