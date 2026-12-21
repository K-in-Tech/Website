import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ToolShell({
  icon: Icon,
  title,
  category,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  category: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition mb-8"
        >
          <ArrowLeft size={16} />
          All Tools
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 mb-6">
            <Icon size={28} className="text-blue-400" />
          </div>

          <div>
            <span className="inline-flex px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.04] text-gray-400 mb-4">
              {category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {title}
          </h1>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">{description}</p>
        </div>

        {children}
      </div>
    </main>
  );
}
