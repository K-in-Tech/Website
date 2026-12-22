import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Panel({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn("card-surface flex min-w-0 flex-col p-5 sm:p-6", className)}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PanelLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="shrink-0 text-sm font-medium text-indigo-300 transition hover:text-indigo-200"
    >
      {children}
    </Link>
  );
}

export function EmptyState({
  icon: Icon,
  message,
  href,
  cta,
}: {
  icon: LucideIcon;
  message: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/10 px-4 py-10 text-center">
      <Icon className="size-5 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">{message}</p>
      <Link
        href={href}
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium transition hover:bg-white/10"
      >
        {cta}
      </Link>
    </div>
  );
}

export function formatDate(value?: string) {
  if (!value) return "";

  return new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
