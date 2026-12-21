import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SessionProvider from "@/components/providers/session-provider";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kintech.dev"),

  title: {
    default: "K in Tech",
    template: "%s | K in Tech",
  },

  description:
    "Learn coding, solve DSA problems, build projects, explore roadmaps, and grow as a software developer with K in Tech.",

  keywords: [
    "K in Tech",
    "Coding Platform",
    "DSA",
    "Data Structures",
    "Algorithms",
    "Programming",
    "Web Development",
    "Next.js",
    "React",
    "Projects",
    "Blogs",
    "Developer Roadmaps",
    "Software Engineering",
    "Coding Interview",
    "LeetCode Alternative",
  ],

  authors: [
    {
      name: "K in Tech",
    },
  ],

  creator: "K in Tech",

  publisher: "K in Tech",

  openGraph: {
    title: "K in Tech",
    description:
      "Learn coding, build projects, solve DSA problems, and grow your developer career.",

    url: "https://kintech.dev",

    siteName: "K in Tech",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "K in Tech",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "K in Tech",

    description:
      "Coding, DSA, Projects, Blogs, and Developer Roadmaps.",

    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionProvider>
      <html
        lang="en"
        className={`dark ${geistSans.variable} ${geistMono.variable}`}
        suppressHydrationWarning
      >
        <body
          className="
            min-h-screen
            bg-background
            text-foreground
            font-sans
            antialiased
            selection:bg-indigo-500/30
            selection:text-white
          "
        >
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]" />
            <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-purple-600/10 blur-[140px]" />
            <div className="absolute bottom-0 -left-40 h-[420px] w-[420px] rounded-full bg-cyan-500/5 blur-[140px]" />
          </div>

          <div className="flex min-h-screen flex-col">
            <Navbar />

            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </div>
        </body>
      </html>
    </SessionProvider>
  );
}