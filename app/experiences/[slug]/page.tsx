import { prisma } from "@/lib/prisma";
import {
  filterCuratedExperiences,
  getCuratedExperience,
  mergeByDate,
  visibleExperiences,
} from "@/lib/experiences";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

function outcomeBadgeClass(outcome: string) {
  switch (outcome) {
    case "Selected":
      return "bg-green-500/20 text-green-400";
    case "Rejected":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-amber-500/20 text-amber-400";
  }
}

function difficultyBadgeClass(difficulty: string) {
  switch (difficulty) {
    case "Easy":
      return "bg-green-500/20 text-green-400";
    case "Hard":
      return "bg-red-500/20 text-red-400";
    default:
      return "bg-amber-500/20 text-amber-400";
  }
}

function getExcerpt(html: string, length = 160) {
  const plainText = html
    .replace(/<h[1-6][^>]*>.*?<\/h[1-6]>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plainText.length <= length) return plainText;

  return `${plainText.slice(0, length).trim()}...`;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const experience =
    getCuratedExperience(slug) ??
    (await prisma.experience.findFirst({
      where: { slug, ...visibleExperiences },
    }));

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  const description = getExcerpt(experience.content);

  return {
    title: `${experience.title} at ${experience.company}`,
    description,
    openGraph: {
      title: `${experience.title} at ${experience.company}`,
      description,
    },
  };
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;

  const curated = getCuratedExperience(slug);

  const experience =
    curated ??
    (await prisma.experience.findFirst({
      where: { slug, ...visibleExperiences },
      include: {
        author: true,
      },
    }));

  if (!experience) return notFound();

  let views = experience.views;

  if (!curated) {
    try {
      const updated = await prisma.experience.update({
        where: {
          id: experience.id,
        },
        data: {
          views: {
            increment: 1,
          },
        },
        select: {
          views: true,
        },
      });

      views = updated.views;
    } catch {}
  }

  const relatedPosts = await prisma.experience
    .findMany({
      where: {
        ...visibleExperiences,
        OR: [
          { company: experience.company },
          { outcome: experience.outcome },
        ],
        id: {
          not: experience.id,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 3,
    })
    .catch(() => []);

  const relatedCurated = filterCuratedExperiences({}).filter(
    (item) =>
      item.id !== experience.id &&
      (item.company === experience.company ||
        item.outcome === experience.outcome)
  );

  // Same company first, then newest.
  const relatedExperiences = mergeByDate(relatedPosts, relatedCurated)
    .sort(
      (a, b) =>
        Number(b.company === experience.company) -
        Number(a.company === experience.company)
    )
    .slice(0, 3);

  const tags =
    experience.tags
      ?.split(",")
      .map((tag) => tag.trim())
      .filter(Boolean) || [];

  const readingTime = Math.max(
    1,
    Math.ceil(experience.content.split(" ").length / 200)
  );

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative">
        <div className="h-[460px] bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-500/20" />

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-5xl mx-auto w-full px-6 pb-16">
            <Link
              href="/experiences"
              className="text-gray-300 hover:text-white"
            >
              ← Back to Experiences
            </Link>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-4 py-2 rounded-full text-sm ${outcomeBadgeClass(
                    experience.outcome
                  )}`}
                >
                  {experience.outcome}
                </span>

                {experience.difficulty && (
                  <span
                    className={`px-4 py-2 rounded-full text-sm ${difficultyBadgeClass(
                      experience.difficulty
                    )}`}
                  >
                    {experience.difficulty}
                  </span>
                )}
              </div>

              <h1 className="text-4xl md:text-6xl font-black mt-6 leading-tight max-w-4xl">
                {experience.title}
              </h1>

              <p className="text-gray-300 text-lg mt-6 max-w-3xl">
                {experience.company} &middot; {experience.role}
                {curated?.location && <> &middot; {curated.location}</>}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10">
                {experience.author?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={experience.author.image}
                    alt={experience.author.name || ""}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-white/10 flex items-center justify-center">
                    👨‍💻
                  </div>
                )}
              </div>

              <div>
                <p className="font-semibold">
                  {experience.author?.name || "Anonymous"}
                </p>

                <p className="text-sm text-gray-400">
                  {curated ? (
                    <>
                      Summarised from a post on{" "}
                      <a
                        href={curated.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        {curated.sourceName}
                      </a>
                      {curated.postedLabel && ` · ${curated.postedLabel}`}
                    </>
                  ) : (
                    <>
                      Shared on{" "}
                      {new Date(experience.createdAt).toLocaleDateString()}
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex gap-6 text-sm text-gray-400">
              <span>⏱ {readingTime} min read</span>

              {!curated && (
                <>
                  <span>👀 {views}</span>

                  <span>❤️ {experience.likes}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* ARTICLE */}
          <article className="max-w-3xl mx-auto">
            <div
              className="
      prose
      prose-invert
      max-w-none

  prose-headings:text-white
  prose-headings:font-bold

  prose-h1:text-4xl
  prose-h2:text-3xl
  prose-h3:text-2xl

  prose-p:text-gray-300
  prose-p:text-base
  prose-p:leading-8

  prose-strong:text-white

  prose-code:text-cyan-400

  prose-pre:bg-zinc-900
  prose-pre:border
  prose-pre:border-white/10
  prose-pre:rounded-xl

  prose-blockquote:border-blue-500
  prose-blockquote:text-gray-300

  prose-a:text-blue-400
  prose-a:no-underline

  prose-img:rounded-2xl
  prose-img:w-full
  prose-img:max-h-[500px]
  prose-img:object-cover
"
              dangerouslySetInnerHTML={{
                __html: experience.content,
              }}
            />

            {tags.length > 0 && (
              <div className="mt-14 border-t border-white/10 pt-8">
                <h3 className="font-bold text-xl mb-5">Tags</h3>

                <div className="flex flex-wrap gap-3">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="
          px-4
          py-2
          rounded-full
          border
          border-white/10
          bg-white/5
          hover:bg-white/10
          transition
        "
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* SIDEBAR */}
          <aside>
            <div className="sticky top-24">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-bold text-xl mb-5">Interview Details</h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Company</span>
                    <span className="font-semibold">
                      {experience.company}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-gray-400">Role</span>
                    <span className="font-semibold text-right">{experience.role}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Outcome</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${outcomeBadgeClass(
                        experience.outcome
                      )}`}
                    >
                      {experience.outcome}
                    </span>
                  </div>

                  {experience.difficulty && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Difficulty</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${difficultyBadgeClass(
                          experience.difficulty
                        )}`}
                      >
                        {experience.difficulty}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 mt-6">
                <h3 className="font-bold text-xl mb-5">About Author</h3>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    {experience.author?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={experience.author.image}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/10 flex items-center justify-center">
                        👨‍💻
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {experience.author?.name || "Anonymous"}
                    </p>

                    <p className="text-gray-400 text-sm">Contributor</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      {relatedExperiences.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <h2 className="text-4xl font-black mb-10">Related Experiences</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedExperiences.map((related) => (
              <Link
                key={related.id}
                href={`/experiences/${related.slug}`}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-blue-500/50 transition"
              >
                <div className="h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center px-6 text-center">
                  <span className="text-lg font-bold text-white/80 line-clamp-2">
                    {related.company}
                  </span>
                </div>

                <div className="p-6">
                  <div
                    className={`inline-block text-xs mb-3 px-3 py-1 rounded-full ${outcomeBadgeClass(
                      related.outcome
                    )}`}
                  >
                    {related.outcome}
                  </div>

                  <h3 className="font-bold text-xl line-clamp-2">
                    {related.title}
                  </h3>

                  <p className="text-gray-400 mt-4 line-clamp-3">
                    {getExcerpt(related.content)}
                  </p>

                  <div className="mt-5 text-blue-400">Read Experience →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
