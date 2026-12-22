import type { Prisma } from "@prisma/client";
import {
  curatedExperiences,
  type CuratedExperience,
} from "@/data/interview-experiences";

// The placeholder entry created while the feature was being tested.
const PLACEHOLDER_AUTHOR = "Test User";

export const visibleExperiences: Prisma.ExperienceWhereInput = {
  // "not" alone would also drop authors who have no name set.
  AND: [
    {
      OR: [
        { author: { name: null } },
        { author: { name: { not: PLACEHOLDER_AUTHOR } } },
      ],
    },
  ],
};

function toExperience(item: CuratedExperience) {
  return {
    id: `curated-${item.slug}`,
    title: item.title,
    company: item.company,
    role: item.role,
    location: item.location,
    outcome: item.outcome,
    // The original posts do not rate difficulty, so none is shown.
    difficulty: "",
    content: item.content,
    slug: item.slug,
    tags: item.tags,
    views: 0,
    likes: 0,
    createdAt: new Date(item.postedAt),
    author: { id: undefined, name: "K in Tech Team", image: null },
    postedLabel: item.postedLabel,
    sourceName: item.sourceName,
    sourceUrl: item.sourceUrl,
  };
}

export type CuratedExperienceItem = ReturnType<typeof toExperience>;

const curated = curatedExperiences.map(toExperience);

export const curatedExperienceCount = curated.length;

export function getCuratedExperience(slug: string) {
  return curated.find((item) => item.slug === slug);
}

type Filters = {
  company?: string | null;
  outcome?: string | null;
  search?: string | null;
};

export function filterCuratedExperiences({ company, outcome, search }: Filters) {
  const query = search?.toLowerCase();

  return curated.filter(
    (item) =>
      (!company || company === "all" || item.company === company) &&
      (!outcome || outcome === "all" || item.outcome === outcome) &&
      (!query ||
        [item.title, item.company, item.role, item.content].some((value) =>
          value.toLowerCase().includes(query)
        ))
  );
}

/** Merges member posts with curated ones, newest first. */
export function mergeByDate<T extends { createdAt: Date }>(
  posts: T[],
  items: CuratedExperienceItem[]
) {
  return [...posts, ...items].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}
