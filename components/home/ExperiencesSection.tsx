import Link from "next/link";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import { prisma } from "@/lib/prisma";
import {
  filterCuratedExperiences,
  mergeByDate,
  visibleExperiences,
} from "@/lib/experiences";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

async function getLatestExperiences() {
  const curated = filterCuratedExperiences({});

  try {
    const posts = await prisma.experience.findMany({
      where: visibleExperiences,
      orderBy: { createdAt: "desc" },
      take: 3,
    });

    return mergeByDate(posts, curated).slice(0, 3);
  } catch (error) {
    console.error("Failed to load experiences:", error);
    return curated.slice(0, 3);
  }
}

export default async function ExperiencesSection() {
  const experiences = await getLatestExperiences();

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Community stories"
          title="Latest Interview Experiences"
          description="Learn what real interviews look like, straight from developers who've been through them."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {experiences.length === 0 ? (
            <div className="card-surface col-span-full flex flex-col items-center gap-3 py-16 text-center">
              <MessageSquareQuote className="size-6 text-muted-foreground" />
              <p className="text-muted-foreground">
                No experiences shared yet
              </p>
            </div>
          ) : (
            experiences.map((experience) => (
              <Link
                key={experience.id}
                href={`/experiences/${experience.slug}`}
                className="card-surface card-surface-hover group block p-6 hover:border-amber-500/30"
              >
                <span className="text-xs font-medium tracking-wide text-amber-400 uppercase">
                  {experience.company}
                </span>

                <h3 className="mt-2 line-clamp-2 text-lg font-semibold transition group-hover:text-amber-300">
                  {experience.title}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                  {experience.role}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{experience.outcome}</span>
                  {experience.difficulty && (
                    <>
                      <span>·</span>
                      <span>{experience.difficulty}</span>
                    </>
                  )}
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200"
          >
            See All Experiences
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
