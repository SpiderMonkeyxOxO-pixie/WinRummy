import { defineCollection, z } from "astro:content";

const verificationStatusEnum = z.enum([
  "verified",
  "platform-claim",
  "not-independently-verified",
  "not-available",
]);

const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string(),
  reviewer: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()),
  sources: z.array(
    z.object({
      label: z.string(),
      url: z.string().url(),
    }),
  ),
  draft: z.boolean().default(false),
  noindex: z.boolean().default(false),
  featuredImage: z.string().optional(),
  verificationStatus: verificationStatusEnum,
});

const updates = defineCollection({
  type: "content",
  schema: baseSchema,
});

const articles = defineCollection({
  type: "content",
  schema: baseSchema,
});

export const collections = { updates, articles };
