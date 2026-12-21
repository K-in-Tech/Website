import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

async function getLatestJobs() {
  try {
    return await prisma.job.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  } catch (error) {
    console.error("Failed to load jobs:", error);
    return [];
  }
}

export default async function JobsSection() {
  const jobs = await getLatestJobs();

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Careers"
          title="Latest Job & Referral Posts"
          description="Open roles and referrals shared by the K in Tech community."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {jobs.length === 0 ? (
            <div className="card-surface col-span-full flex flex-col items-center gap-3 py-16 text-center">
              <Briefcase className="size-6 text-muted-foreground" />
              <p className="text-muted-foreground">No jobs posted yet</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="card-surface card-surface-hover group flex flex-col p-6 hover:border-cyan-500/30"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium tracking-wide text-cyan-400 uppercase">
                    {job.company}
                  </span>

                  {job.isReferral && (
                    <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-400 ring-1 ring-cyan-500/20">
                      Referral
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-semibold transition group-hover:text-cyan-300">
                  {job.title}
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  {job.location} · {job.workType} · {job.employmentType}
                </p>

                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start rounded-lg bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400 ring-1 ring-cyan-500/20 transition hover:bg-cyan-500/15"
                >
                  Apply Now
                </a>
              </div>
            ))
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400"
          >
            See All Jobs
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
