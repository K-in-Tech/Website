import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Briefcase, MapPin, Building2 } from "lucide-react";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const JOB_GRADIENTS = [
  "from-indigo-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-purple-500 to-fuchsia-400",
  "from-pink-500 to-rose-400",
  "from-amber-500 to-orange-400",
  "from-blue-500 to-indigo-400",
];

function getJobGradient(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return JOB_GRADIENTS[hash % JOB_GRADIENTS.length];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const job = await prisma.job.findUnique({
    where: { slug },
  });

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: `${job.title} at ${job.company} | K in Tech`,
    description: job.description.slice(0, 160),
    openGraph: {
      title: `${job.title} at ${job.company}`,
      description: job.description.slice(0, 160),
    },
  };
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;

  const job = await prisma.job.findUnique({
    where: { slug },
    include: {
      author: true,
    },
  });

  if (!job) return notFound();

  let views = job.views;

  try {
    const updated = await prisma.job.update({
      where: { id: job.id },
      data: {
        views: { increment: 1 },
      },
      select: { views: true },
    });

    views = updated.views;
  } catch {}

  const similarJobs = await prisma.job.findMany({
    where: {
      id: { not: job.id },
      OR: [
        { workType: job.workType },
        { employmentType: job.employmentType },
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 3,
    include: {
      author: {
        select: { id: true, name: true, image: true },
      },
    },
  });

  const tags = job.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative">
        <div
          className={`h-[280px] bg-gradient-to-br ${getJobGradient(
            job.id
          )} opacity-20`}
        />

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-5xl mx-auto w-full px-6 pb-16">
            <Link href="/jobs" className="text-gray-300 hover:text-white">
              ← Back to Jobs
            </Link>

            <div className="mt-8 flex items-start gap-6">
              <div
                className={`hidden sm:flex h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br ${getJobGradient(
                  job.id
                )} items-center justify-center`}
              >
                <Briefcase className="h-9 w-9 text-black/40" />
              </div>

              <div>
                <h1 className="text-4xl md:text-6xl font-black leading-tight max-w-4xl">
                  {job.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 mt-6 text-gray-300">
                  <span className="flex items-center gap-2 text-lg font-medium">
                    <Building2 className="h-5 w-5" />
                    {job.company}
                  </span>

                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 mt-6">
                  <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 text-sm">
                    {job.workType}
                  </span>

                  <span className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm">
                    {job.employmentType}
                  </span>

                  {job.isReferral && (
                    <span className="px-4 py-2 rounded-full bg-amber-500/20 text-amber-400 text-sm">
                      Referral
                    </span>
                  )}
                </div>
              </div>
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
                {job.author?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={job.author.image}
                    alt={job.author.name || ""}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-white/10 flex items-center justify-center">
                    👤
                  </div>
                )}
              </div>

              <div>
                <p className="font-semibold">
                  {job.author?.name || "Anonymous"}
                </p>

                <p className="text-sm text-gray-400">
                  Posted on{" "}
                  {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex gap-6 text-sm text-gray-400">
              <span>👀 {views}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12">
          <article className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-5">
              About this role
            </h2>

            <p className="text-gray-300 text-base leading-8 whitespace-pre-line">
              {job.description}
            </p>

            {tags.length > 0 && (
              <div className="mt-14 border-t border-white/10 pt-8">
                <h3 className="font-bold text-xl mb-5">Skills & Tags</h3>

                <div className="flex flex-wrap gap-3">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>

          <aside>
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-bold text-xl mb-4">
                  {job.isReferral ? "Referral" : "Official Posting"}
                </h3>

                <p className="text-gray-400 text-sm mb-6">
                  {job.isReferral
                    ? "This opportunity was shared as a referral by a community member."
                    : "Apply directly through the link below."}
                </p>

                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full py-4 rounded-2xl bg-green-500 text-black font-bold hover:bg-green-400 transition"
                >
                  Apply Now →
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SIMILAR JOBS */}
      {similarJobs.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <h2 className="text-4xl font-black mb-10">Similar Jobs</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {similarJobs.map((related) => (
              <Link
                key={related.id}
                href={`/jobs/${related.slug}`}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-green-500/50 transition"
              >
                <div
                  className={`h-28 bg-gradient-to-br ${getJobGradient(
                    related.id
                  )} flex items-center justify-center`}
                >
                  <Briefcase className="h-8 w-8 text-black/30" />
                </div>

                <div className="p-6">
                  <div className="text-xs text-green-400 mb-3">
                    {related.company}
                  </div>

                  <h3 className="font-bold text-xl line-clamp-2">
                    {related.title}
                  </h3>

                  <p className="text-gray-400 mt-4 line-clamp-3">
                    {related.description}
                  </p>

                  <div className="mt-5 text-green-400">View Job →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
