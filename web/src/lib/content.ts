import { getCollection, type CollectionEntry } from "astro:content";

export type ContentCollection = "articles" | "tutorials" | "quizzes" | "games";

export type ContentItem =
  | { collection: "articles"; entry: CollectionEntry<"articles"> }
  | { collection: "tutorials"; entry: CollectionEntry<"tutorials"> }
  | { collection: "quizzes"; entry: CollectionEntry<"quizzes"> }
  | { collection: "games"; entry: CollectionEntry<"games"> };

const routePrefixes: Record<ContentCollection, string> = {
  articles: "materialy",
  tutorials: "navody",
  quizzes: "kvizy",
  games: "hry",
};

const categoryLabels = {
  hardware: "Hardware",
  programming: "Programování",
  cybersecurity: "Kybernetická bezpečnost",
  graphics: "Počítačová grafika",
} as const;

const levelLabels = {
  beginner: "Začátečník",
  intermediate: "Středně pokročilý",
  advanced: "Pokročilý",
} as const;

export async function getAllContentItems(): Promise<ContentItem[]> {
  const [articles, tutorials, quizzes, games] = await Promise.all([
    getCollection("articles"),
    getCollection("tutorials"),
    getCollection("quizzes"),
    getCollection("games"),
  ]);

  const items: ContentItem[] = [
    ...articles.map((entry) => ({ collection: "articles" as const, entry })),
    ...tutorials.map((entry) => ({ collection: "tutorials" as const, entry })),
    ...quizzes.map((entry) => ({ collection: "quizzes" as const, entry })),
    ...games.map((entry) => ({ collection: "games" as const, entry })),
  ];

  const slugs = new Map<string, ContentCollection>();
  for (const item of items) {
    const { slug, related } = item.entry.data;
    const owner = slugs.get(slug);
    if (owner) {
      throw new Error(`Duplicitní obsahový slug "${slug}" v kolekcích ${owner} a ${item.collection}.`);
    }
    slugs.set(slug, item.collection);
    for (const relatedSlug of related) {
      if (relatedSlug === slug) {
        throw new Error(`Materiál "${slug}" odkazuje sám na sebe.`);
      }
    }
  }

  for (const item of items) {
    for (const relatedSlug of item.entry.data.related) {
      if (!slugs.has(relatedSlug)) {
        throw new Error(`Materiál "${item.entry.data.slug}" odkazuje na neexistující obsah "${relatedSlug}".`);
      }
    }
  }

  return items;
}

export function isVisibleContent(item: ContentItem): boolean {
  return !import.meta.env.PROD || item.entry.data.status === "published";
}

export function getContentRoute(item: ContentItem): string {
  return `/${routePrefixes[item.collection]}/${item.entry.data.slug}/`;
}

export function getCategoryLabel(category: keyof typeof categoryLabels): string {
  return categoryLabels[category];
}

export function getLevelLabel(level: keyof typeof levelLabels): string {
  return levelLabels[level];
}

export function getRelatedItems(item: ContentItem, items: ContentItem[]): ContentItem[] {
  const relatedSlugs = new Set(item.entry.data.related);
  return items.filter((candidate) => relatedSlugs.has(candidate.entry.data.slug) && isVisibleContent(candidate));
}

export function isStandaloneQuiz(item: ContentItem): item is Extract<ContentItem, { collection: "quizzes" }> {
  return item.collection === "quizzes" && item.entry.data.placement === "standalone";
}

export function asCardItem(item: ContentItem) {
  return {
    href: getContentRoute(item),
    title: item.entry.data.title,
    description: item.entry.data.description,
    category: getCategoryLabel(item.entry.data.category),
    level: getLevelLabel(item.entry.data.level),
    durationMinutes: item.entry.data.durationMinutes,
    status: item.entry.data.status,
  };
}
