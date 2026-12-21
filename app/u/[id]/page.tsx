import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function getUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      image: true,
      xp: true,
      streak: true,
      createdAt: true,

      _count: {
        select: {
          solved: true,
          bookmarks: true,
          blogs: true,
          projects: true,
          experiences: true,
          jobs: true,
        },
      },

      blogs: {
        select: { id: true, slug: true, title: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 3,
      },

      projects: {
        select: {
          id: true,
          title: true,
          githubUrl: true,
          liveUrl: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 3,
      },

      experiences: {
        select: {
          id: true,
          slug: true,
          title: true,
          company: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 3,
      },

      jobs: {
        select: {
          id: true,
          slug: true,
          title: true,
          company: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 3,
      },
    },
  });
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await auth();
  const userId = session?.user?.id;

  // Redirect own public profile to dashboard
  if (userId === id) {
    redirect("/dashboard");
  }

  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  const level = Math.floor(user.xp / 100) + 1;

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-14">

          <Link
            href="/leaderboard"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition hover:text-gray-300"
          >
            ← Back to Leaderboard
          </Link>

          <div className="mt-6 flex flex-col md:flex-row items-center gap-8">

            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={user.name || "User"}
                className="h-32 w-32 rounded-full border-4 border-white/10 object-cover shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-5xl font-bold shadow-xl">
                {(user.name || "A")[0].toUpperCase()}
              </div>
            )}

            <div className="text-center md:text-left">

              <h1 className="text-4xl md:text-5xl font-black">
                {user.name || "Anonymous"}
              </h1>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gray-300">
                  Level {level}
                </span>
                <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                  🔥 {user.streak} day streak
                </span>
              </div>

              <p className="text-gray-400 mt-3">
                Public Developer Profile
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Joined{" "}
                {new Date(user.createdAt).toLocaleDateString()}
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto px-6 py-10">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Total XP
            </p>

            <h3 className="text-4xl font-black text-blue-400 mt-3">
              {user.xp.toLocaleString()}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Current Streak
            </p>

            <h3 className="text-4xl font-black text-orange-400 mt-3">
              🔥 {user.streak}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Problems Solved
            </p>

            <h3 className="text-4xl font-black text-green-400 mt-3">
              {user._count.solved}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Projects
            </p>

            <h3 className="text-4xl font-black text-purple-400 mt-3">
              {user._count.projects}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Blogs
            </p>

            <h3 className="text-4xl font-black mt-3">
              {user._count.blogs}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Bookmarks
            </p>

            <h3 className="text-4xl font-black mt-3">
              {user._count.bookmarks}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Experiences
            </p>

            <h3 className="text-4xl font-black text-amber-400 mt-3">
              {user._count.experiences}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-gray-400 text-sm">
              Job Posts
            </p>

            <h3 className="text-4xl font-black text-cyan-400 mt-3">
              {user._count.jobs}
            </h3>
          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section className="max-w-6xl mx-auto px-6 pb-8">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

          <h2 className="text-2xl font-bold mb-6">
            🏆 Achievements
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <div className="rounded-2xl bg-yellow-500/10 border border-yellow-500/20 p-5">
              <div className="text-3xl">⚡</div>

              <h3 className="font-semibold mt-3">
                XP Earner
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                Earned {user.xp.toLocaleString()} XP
              </p>
            </div>

            <div className="rounded-2xl bg-orange-500/10 border border-orange-500/20 p-5">
              <div className="text-3xl">🔥</div>

              <h3 className="font-semibold mt-3">
                Streak Master
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                Maintained a {user.streak} day streak
              </p>
            </div>

            <div className="rounded-2xl bg-green-500/10 border border-green-500/20 p-5">
              <div className="text-3xl">✅</div>

              <h3 className="font-semibold mt-3">
                Problem Solver
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                Solved {user._count.solved} coding problems
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ACTIVITY */}
      <section className="max-w-6xl mx-auto px-6 pb-16">

        <h2 className="text-2xl font-bold mb-6">
          📈 Activity
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <ActivityPanel title="Recent Blogs" emptyLabel="No blogs yet">
            {user.blogs.map((blog) => (
              <ActivityItem
                key={blog.id}
                href={`/blogs/${blog.slug || blog.id}`}
                title={blog.title}
                date={blog.createdAt}
              />
            ))}
          </ActivityPanel>

          <ActivityPanel title="Recent Projects" emptyLabel="No projects yet">
            {user.projects.map((project) => (
              <ActivityItem
                key={project.id}
                href={project.liveUrl || project.githubUrl || undefined}
                title={project.title}
                date={project.createdAt}
              />
            ))}
          </ActivityPanel>

          <ActivityPanel
            title="Recent Experiences"
            emptyLabel="No experiences shared yet"
          >
            {user.experiences.map((experience) => (
              <ActivityItem
                key={experience.id}
                href={`/experiences/${experience.slug}`}
                title={experience.title}
                subtitle={experience.company}
                date={experience.createdAt}
              />
            ))}
          </ActivityPanel>

          <ActivityPanel title="Recent Jobs" emptyLabel="No jobs posted yet">
            {user.jobs.map((job) => (
              <ActivityItem
                key={job.id}
                href={`/jobs/${job.slug}`}
                title={job.title}
                subtitle={job.company}
                date={job.createdAt}
              />
            ))}
          </ActivityPanel>

        </div>

      </section>

    </main>
  );
}

function ActivityPanel({
  title,
  emptyLabel,
  children,
}: {
  title: string;
  emptyLabel: string;
  children: React.ReactNode;
}) {
  const hasChildren = Array.isArray(children)
    ? children.length > 0
    : Boolean(children);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h3 className="font-bold mb-4">{title}</h3>

      {hasChildren ? (
        <div className="space-y-3">{children}</div>
      ) : (
        <p className="text-sm text-gray-500">{emptyLabel}</p>
      )}
    </div>
  );
}

function ActivityItem({
  href,
  title,
  subtitle,
  date,
}: {
  href?: string;
  title: string;
  subtitle?: string;
  date: Date;
}) {
  const content = (
    <>
      <p className="font-medium line-clamp-1">{title}</p>

      <p className="mt-1 text-xs text-gray-500">
        {subtitle ? `${subtitle} · ` : ""}
        {new Date(date).toLocaleDateString()}
      </p>
    </>
  );

  if (!href) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
        {content}
      </div>
    );
  }

  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="block rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-white/20 hover:bg-black/30"
    >
      {content}
    </a>
  );
}