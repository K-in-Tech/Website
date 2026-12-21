import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import BlogsSection from "@/components/home/BlogsSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ExperiencesSection from "@/components/home/ExperiencesSection";
import JobsSection from "@/components/home/JobsSection";
import RoadmapsSection from "@/components/home/RoadmapsSection";
import AIToolsSection from "@/components/home/AIToolsSection";
import { prisma } from "@/lib/prisma";
import { problems } from "@/data/problems";

async function getPlatformStats() {
  try {
    const [tutorials, projects, experiences, jobs] = await Promise.all([
      prisma.blog.count(),
      prisma.project.count(),
      prisma.experience.count(),
      prisma.job.count(),
    ]);

    return {
      tutorials,
      codingProblems: problems.length,
      projects,
      experiences,
      jobs,
    };
  } catch (error) {
    console.error("Failed to load platform stats:", error);
    return {
      tutorials: 0,
      codingProblems: problems.length,
      projects: 0,
      experiences: 0,
      jobs: 0,
    };
  }
}

export default async function HomePage() {
  const stats = await getPlatformStats();

  return (
    <>
      <HeroSection
        codingProblems={`${stats.codingProblems}+`}
        projects={`${stats.projects}+`}
      />

      <StatsSection
        subscribers={"10K+"}
        tutorials={`${stats.tutorials}+`}
        codingProblems={`${stats.codingProblems}+`}
        projects={`${stats.projects}+`}
        experiences={`${stats.experiences}+`}
        jobs={`${stats.jobs}+`}
        youtubeUrl="https://youtube.com/@k-in-tech"
      />

      <FeaturesSection />

      <BlogsSection />

      <ProjectsSection />

      <ExperiencesSection />

      <JobsSection />

      <RoadmapsSection />

      <AIToolsSection />
    </>
  );
}
