import { prisma } from "@/lib/prisma";
import Link from "next/link";
import LeaderboardClient from "./LeaderboardClient";
import { auth } from "@/lib/auth";
import { getProfileRoute } from "@/lib/profile-route";
export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getLeaderboard() {
  try {
    const users = await prisma.user.findMany({
  orderBy: {
    xp: "desc",
  },
  take: 100,
  select: {
    id: true,
    name: true,
    image: true,
    xp: true,
    streak: true,
  },
    });

    return users;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function LeaderboardPage() {
  const users = await getLeaderboard();
  const topThree = users.slice(0, 3);
  const highestXP = users[0]?.xp || 0;

  const session = await auth();
  const userId = session?.user?.id;

  return (
    <main className="min-h-screen bg-black text-white">
      <LeaderboardClient />

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">

          <div className="inline-flex px-4 py-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 text-sm mb-6">
            Global Rankings
          </div>

          <h1 className="text-6xl font-black">
            🏆 Leaderboard
          </h1>

          <p className="text-gray-400 text-lg mt-5 max-w-2xl mx-auto">
            Compete with developers worldwide, earn XP, solve challenges, publish content and climb the rankings.
          </p>

        </div>
      </section>

      {/* PODIUM */}
      {topThree.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-14">

          <div className="grid md:grid-cols-3 gap-6">

            {topThree.map((user, index) => {
              const isYou = user.id === userId;

              return (
                <Link
                  key={user.id}
                  href={getProfileRoute(user.id, userId)}
                  className={`group relative rounded-3xl border p-8 text-center transition hover:scale-[1.02] cursor-pointer ${index === 0
                      ? "border-yellow-500/30 bg-yellow-500/10"
                      : index === 1
                        ? "border-gray-500/30 bg-white/5"
                        : "border-orange-500/30 bg-orange-500/10"
                    } ${isYou ? "ring-2 ring-blue-500" : ""}`}
                >
                  {isYou && (
                    <span className="absolute top-4 right-4 rounded-full bg-blue-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                      You
                    </span>
                  )}

                  <div className="text-5xl mb-4">
                    {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                  </div>

                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="mx-auto h-20 w-20 rounded-full border-2 border-white/10 object-cover"
                    />
                  ) : (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-2xl font-bold">
                      {(user.name || "A")[0].toUpperCase()}
                    </div>
                  )}

                  <h3 className="text-xl font-bold mt-4 group-hover:text-blue-400 transition">
                    {user.name || "Anonymous"}
                  </h3>

                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-gray-300">
                      Level {Math.floor(user.xp / 100) + 1}
                    </span>
                  </div>

                  <p className="text-blue-400 font-bold mt-3">
                    {user.xp.toLocaleString()} XP
                  </p>

                  <p className="text-gray-400 text-sm mt-1">
                    🔥 {user.streak || 0} day streak
                  </p>

                  <p className="mt-3 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition">
                    View Profile →
                  </p>
                </Link>
              );
            })}

          </div>

        </section>
      )}

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-gray-400">Developers</p>
            <h3 className="text-5xl font-black mt-3">{users.length}</h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-gray-400">Highest XP</p>
            <h3 className="text-5xl font-black text-blue-400 mt-3">
              {highestXP.toLocaleString()}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-gray-400">Top Developer</p>
            <h3 className="text-3xl font-bold text-yellow-400 mt-3">
              {users[0]?.name || "No Users"}
            </h3>
          </div>

        </div>

      </section>

      {/* TABLE */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">

          {/* HEADER */}
          <div className="hidden sm:grid grid-cols-12 px-6 py-5 border-b border-white/10 text-gray-400 text-sm font-medium">
            <div className="col-span-2">Rank</div>
            <div className="col-span-5">Developer</div>
            <div className="col-span-2">Level</div>
            <div className="col-span-1">XP</div>
            <div className="col-span-2">Streak</div>
          </div>

          {/* ROWS */}
          {users.length > 0 ? (
            users.map((user, index) => {
              const isYou = user.id === userId;

              return (
                <Link
                  key={user.id}
                  href={getProfileRoute(user.id, userId)}
                  className={`group flex sm:grid sm:grid-cols-12 items-center gap-4 sm:gap-0 px-6 py-5 border-b border-white/5 transition hover:bg-white/5 ${isYou ? "bg-blue-500/5" : ""
                    }`}
                >
                  <div className="hidden sm:block sm:col-span-2 font-bold">
                    #{index + 1}
                  </div>

                  <div className="flex flex-1 items-center gap-4 sm:col-span-5">
                    <div className="relative shrink-0">
                      {user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.image}
                          alt={user.name || "User"}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-bold">
                          {(user.name || "A")[0].toUpperCase()}
                        </div>
                      )}
                      <span className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-bold text-gray-400 ring-1 ring-white/10 sm:hidden">
                        {index + 1}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="flex items-center gap-2 font-semibold group-hover:text-blue-400 transition">
                        <span className="truncate">{user.name || "Anonymous"}</span>
                        {isYou && (
                          <span className="shrink-0 rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                            You
                          </span>
                        )}
                      </p>

                      <p className="text-xs text-gray-500">
                        {isYou ? "Your Dashboard" : "View Public Profile"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400 sm:hidden">
                        Level {Math.floor(user.xp / 100) + 1} ·{" "}
                        <span className="text-blue-400">
                          {user.xp.toLocaleString()} XP
                        </span>{" "}
                        · 🔥 {user.streak || 0}
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:block sm:col-span-2 text-gray-300">
                    Level {Math.floor(user.xp / 100) + 1}
                  </div>

                  <div className="hidden sm:block sm:col-span-1 font-bold text-blue-400">
                    {user.xp.toLocaleString()}
                  </div>

                  <div className="hidden sm:block sm:col-span-2 text-orange-400">
                    🔥 {user.streak || 0}
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="p-16 text-center text-gray-400">
              No leaderboard data available
            </div>
          )}

        </div>

      </section>

    </main>
  );
}