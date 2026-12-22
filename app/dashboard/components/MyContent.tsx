"use client";

import Link from "next/link";
import {
  Briefcase,
  ExternalLink,
  FolderGit2,
  MessageSquareQuote,
  PenSquare,
  Pencil,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState, Panel, PanelLink, formatDate } from "./Panel";

type Base = { id: string; title: string; createdAt?: string };

export type Blog = Base & { slug: string; category: string; views?: number };
export type Project = Base & {
  techStack?: string;
  githubUrl?: string;
  liveUrl?: string;
};
export type Experience = Base & {
  slug: string;
  company: string;
  outcome: string;
  views?: number;
};
export type Job = Base & {
  slug: string;
  company: string;
  location: string;
  workType: string;
  views?: number;
};

type Props = {
  blogs: Blog[];
  projects: Project[];
  experiences: Experience[];
  jobs: Job[];
  counts: { blogs: number; projects: number; experiences: number; jobs: number };
  onDeleteBlog: (id: string) => void;
};

type Row = {
  id: string;
  title: string;
  href?: string;
  meta: (string | undefined)[];
  actions?: React.ReactNode;
};

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-white/10 hover:text-foreground";

const views = (count = 0) => `${count} ${count === 1 ? "view" : "views"}`;

export default function MyContent({
  blogs,
  projects,
  experiences,
  jobs,
  counts,
  onDeleteBlog,
}: Props) {
  const tabs: {
    id: string;
    label: string;
    count: number;
    icon: LucideIcon;
    empty: string;
    cta: string;
    newHref: string;
    allHref: string;
    rows: Row[];
  }[] = [
    {
      id: "blogs",
      label: "Blogs",
      count: counts.blogs,
      icon: PenSquare,
      empty: "You haven't written a blog yet.",
      cta: "Write a blog",
      newHref: "/blogs/new",
      allHref: "/blogs",
      rows: blogs.map((blog) => ({
        id: blog.id,
        title: blog.title,
        href: `/blogs/${blog.slug}`,
        meta: [blog.category, formatDate(blog.createdAt), views(blog.views)],
        actions: (
          <>
            <Link
              href={`/blogs/edit/${blog.id}`}
              aria-label={`Edit ${blog.title}`}
              className={iconButton}
            >
              <Pencil className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => onDeleteBlog(blog.id)}
              aria-label={`Delete ${blog.title}`}
              className={`${iconButton} hover:bg-red-500/10 hover:text-red-400`}
            >
              <Trash2 className="size-4" />
            </button>
          </>
        ),
      })),
    },
    {
      id: "projects",
      label: "Projects",
      count: counts.projects,
      icon: FolderGit2,
      empty: "You haven't published a project yet.",
      cta: "Publish a project",
      newHref: "/projects/new",
      allHref: "/projects",
      rows: projects.map((project) => ({
        id: project.id,
        title: project.title,
        meta: [project.techStack, formatDate(project.createdAt)],
        actions: (
          <>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code for ${project.title}`}
                className={iconButton}
              >
                <FolderGit2 className="size-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className={iconButton}
              >
                <ExternalLink className="size-4" />
              </a>
            )}
          </>
        ),
      })),
    },
    {
      id: "experiences",
      label: "Experiences",
      count: counts.experiences,
      icon: MessageSquareQuote,
      empty: "You haven't shared an interview experience yet.",
      cta: "Share an experience",
      newHref: "/experiences/new",
      allHref: "/experiences",
      rows: experiences.map((experience) => ({
        id: experience.id,
        title: experience.title,
        href: `/experiences/${experience.slug}`,
        meta: [
          experience.company,
          experience.outcome,
          formatDate(experience.createdAt),
          views(experience.views),
        ],
      })),
    },
    {
      id: "jobs",
      label: "Jobs",
      count: counts.jobs,
      icon: Briefcase,
      empty: "You haven't posted a job yet.",
      cta: "Post a job",
      newHref: "/jobs/new",
      allHref: "/jobs",
      rows: jobs.map((job) => ({
        id: job.id,
        title: job.title,
        href: `/jobs/${job.slug}`,
        meta: [
          job.company,
          job.location,
          job.workType,
          formatDate(job.createdAt),
          views(job.views),
        ],
      })),
    },
  ];

  return (
    <Panel title="Your content" description="Your latest posts of each type">
      <Tabs defaultValue="blogs" className="gap-4">
        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <TabsList className="group-data-horizontal/tabs:h-10">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="px-2 sm:px-3">
                {tab.label}
                <span className="hidden text-xs text-muted-foreground tabular-nums sm:inline">
                  {tab.count}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id}>
            {tab.rows.length === 0 ? (
              <EmptyState
                icon={tab.icon}
                message={tab.empty}
                href={tab.newHref}
                cta={tab.cta}
              />
            ) : (
              <>
                <ul className="divide-y divide-white/5">
                  {tab.rows.map((row) => (
                    <li key={row.id} className="flex items-center gap-3 py-3">
                      <div className="min-w-0 flex-1">
                        {row.href ? (
                          <Link
                            href={row.href}
                            className="block truncate font-medium transition hover:text-indigo-300"
                          >
                            {row.title}
                          </Link>
                        ) : (
                          <p className="truncate font-medium">{row.title}</p>
                        )}
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {row.meta.filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      {row.actions && (
                        <div className="flex shrink-0">{row.actions}</div>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between gap-4">
                  <PanelLink href={tab.newHref}>{tab.cta}</PanelLink>
                  <PanelLink href={tab.allHref}>
                    Browse all {tab.label.toLowerCase()}
                  </PanelLink>
                </div>
              </>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </Panel>
  );
}
