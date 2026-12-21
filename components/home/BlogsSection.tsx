import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/home/section-heading";

async function getLatestBlogs() {
  try {
    return await prisma.blog.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  } catch (error) {
    console.error("Failed to load blogs:", error);
    return [];
  }
}

export default async function BlogsSection() {
  const blogs = await getLatestBlogs();

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="From the blog"
          title="Latest Blogs & Tutorials"
          description="Learn concepts, solve problems, and improve your development skills."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {blogs.length === 0 ? (
            <div className="card-surface col-span-full flex flex-col items-center gap-3 py-16 text-center">
              <FileText className="size-6 text-muted-foreground" />
              <p className="text-muted-foreground">No blogs published yet</p>
            </div>
          ) : (
            blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.slug || blog.id}`}
                className="card-surface card-surface-hover group block p-6 hover:border-indigo-500/30"
              >
                <span className="text-xs font-medium tracking-wide text-indigo-400 uppercase">
                  {blog.category}
                </span>

                <h3 className="mt-2 line-clamp-2 text-lg font-semibold transition group-hover:text-indigo-300">
                  {blog.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                  {blog.excerpt || "Read this blog to learn more..."}
                </p>

                <div className="mt-4 text-xs text-muted-foreground">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200"
          >
            See All Blogs
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
