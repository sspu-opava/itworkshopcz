import { z } from "astro/zod";

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Použij stabilní ASCII slug bez diakritiky.");

const sourceSchema = z.object({
  title: z.string().trim().min(1),
  url: z.url().refine((value) => value.startsWith("https://"), "Zdroje musí používat HTTPS."),
  checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().trim().min(1).optional(),
});

export const contentMetadataSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  slug: slugSchema,
  category: z.enum(["hardware", "programming", "cybersecurity", "graphics"]),
  tags: z.array(z.string().trim().min(1)).min(1),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  durationMinutes: z.number().int().positive(),
  status: z.enum(["draft", "published"]),
  objectives: z.array(z.string().trim().min(1)).min(1),
  related: z.array(slugSchema).default([]),
  sources: z.array(sourceSchema).default([]),
  hero: z.object({ asset: z.string().trim().min(1), alt: z.string().trim().min(1) }).optional(),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const articleSchema = contentMetadataSchema.extend({
  tocExtras: z.array(z.object({ id: slugSchema, title: z.string().trim().min(1) })).default([]),
});

const questionBaseSchema = z.object({
  id: slugSchema,
  section: z.string().trim().min(1),
  prompt: z.string().trim().min(8),
  points: z.number().int().positive(),
  explanation: z.string().trim().min(1),
  hint: z.string().trim().min(1).optional(),
});

const answerOptionSchema = z.object({
  id: slugSchema,
  label: z.string().trim().min(1),
});

const singleQuestionSchema = questionBaseSchema.extend({
  type: z.literal("single"),
  options: z.array(answerOptionSchema).min(2),
  correctId: slugSchema,
});

const imageQuestionSchema = questionBaseSchema.extend({
  type: z.literal("image"),
  options: z.array(answerOptionSchema).min(2),
  correctId: slugSchema,
  image: z.object({
    component: z.literal("ram-module"),
    alt: z.string().trim().min(10),
    caption: z.string().trim().min(10),
    provenance: z.literal("author-created-schematic"),
  }),
});

const booleanQuestionSchema = questionBaseSchema.extend({
  type: z.literal("boolean"),
  correct: z.boolean(),
});

const matchingQuestionSchema = questionBaseSchema.extend({
  type: z.literal("matching"),
  items: z.array(answerOptionSchema).min(2),
  options: z.array(answerOptionSchema).min(2),
  correctPairs: z.array(z.object({ itemId: slugSchema, optionId: slugSchema })).min(2),
});

const questionSchema = z.discriminatedUnion("type", [
  singleQuestionSchema,
  imageQuestionSchema,
  booleanQuestionSchema,
  matchingQuestionSchema,
]);

export const quizSchema = contentMetadataSchema.extend({
  schemaVersion: z.literal(1),
  placement: z.enum(["standalone", "embedded"]),
  questions: z.array(questionSchema).min(1),
}).superRefine((quiz, context) => {
  const questionIds = new Set<string>();

  quiz.questions.forEach((question, questionIndex) => {
    if (questionIds.has(question.id)) {
      context.addIssue({
        code: "custom",
        path: ["questions", questionIndex, "id"],
        message: `Duplicitní ID otázky: ${question.id}`,
      });
    }
    questionIds.add(question.id);

    if (question.type === "single" || question.type === "image") {
      const optionIds = question.options.map((option) => option.id);
      if (new Set(optionIds).size !== optionIds.length) {
        context.addIssue({
          code: "custom",
          path: ["questions", questionIndex, "options"],
          message: "ID možností musí být jedinečná.",
        });
      }
      if (!optionIds.includes(question.correctId)) {
        context.addIssue({
          code: "custom",
          path: ["questions", questionIndex, "correctId"],
          message: "Správná odpověď musí odkazovat na existující možnost.",
        });
      }
    }

    if (question.type === "matching") {
      const itemIds = question.items.map((item) => item.id);
      const optionIds = question.options.map((option) => option.id);
      const pairItemIds = question.correctPairs.map((pair) => pair.itemId);
      const pairOptionIds = question.correctPairs.map((pair) => pair.optionId);

      if (new Set(itemIds).size !== itemIds.length || new Set(optionIds).size !== optionIds.length) {
        context.addIssue({
          code: "custom",
          path: ["questions", questionIndex],
          message: "ID přiřazovaných položek i možností musí být jedinečná.",
        });
      }
      if (
        pairItemIds.length !== itemIds.length ||
        new Set(pairItemIds).size !== pairItemIds.length ||
        pairItemIds.some((id) => !itemIds.includes(id)) ||
        pairOptionIds.some((id) => !optionIds.includes(id)) ||
        new Set(pairOptionIds).size !== pairOptionIds.length
      ) {
        context.addIssue({
          code: "custom",
          path: ["questions", questionIndex, "correctPairs"],
          message: "Klíč přiřazování musí jednoznačně pokrýt každou levou položku a používat existující možnosti.",
        });
      }
    }
  });
});

const rgbChannelSchema = z.number().int().min(0).max(255);

export const gameSchema = contentMetadataSchema.extend({
  schemaVersion: z.literal(1),
  gameType: z.literal("rgb-target-match"),
  scoreModel: z.literal("euclidean-srgb"),
  rounds: z.array(z.object({
    id: slugSchema,
    target: z.tuple([rgbChannelSchema, rgbChannelSchema, rgbChannelSchema]),
  })).min(1),
}).superRefine((game, context) => {
  const ids = game.rounds.map((round) => round.id);
  if (new Set(ids).size !== ids.length) {
    context.addIssue({ code: "custom", path: ["rounds"], message: "ID kol musí být jedinečná." });
  }
});

export type ContentMetadata = z.infer<typeof contentMetadataSchema>;
export type ArticleData = z.infer<typeof articleSchema>;
export type QuizData = z.infer<typeof quizSchema>;
export type GameData = z.infer<typeof gameSchema>;
