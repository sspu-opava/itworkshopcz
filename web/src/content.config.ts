import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { articleSchema, contentMetadataSchema, gameSchema, quizSchema } from "./lib/content-schemas";

const articles = defineCollection({
  loader: glob({ base: "./src/content/articles", pattern: "**/*.mdx" }),
  schema: articleSchema,
});

const tutorials = defineCollection({
  loader: glob({ base: "./src/content/tutorials", pattern: "**/*.mdx" }),
  schema: contentMetadataSchema,
});

const quizzes = defineCollection({
  loader: glob({ base: "./src/content/quizzes", pattern: "**/*.json" }),
  schema: quizSchema,
});

const games = defineCollection({
  loader: glob({ base: "./src/content/games", pattern: "**/*.json" }),
  schema: gameSchema,
});

export const collections = { articles, tutorials, quizzes, games };
