import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Posts | Working Learner",
  description: "Browse articles and posts by the Working Learner community.",
};

// Mock data for posts
const posts = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    content:
      "Next.js is a React framework for building full-stack web applications...",
    author: "Admin",
    date: "2023-10-01",
  },
  {
    id: 2,
    title: "Understanding Tailwind CSS",
    content:
      "Tailwind CSS is a utility-first CSS framework for rapidly building...",
    author: "User",
    date: "2023-10-05",
  },
  {
    id: 3,
    title: "NestJS for Backend",
    content:
      "NestJS is a progressive Node.js framework for building efficient...",
    author: "Admin",
    date: "2023-10-10",
  },
];

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gray-900 border-b border-gray-800 shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tighter text-primary font-mono drop-shadow-[0_0_8px_rgba(0,255,65,0.5)]">
            {">_"} /posts
          </h1>
          <Link href="/dashboard">
            <Button variant="outline" className="text-primary border-primary bg-transparent hover:bg-primary/10">Back to Dashboard</Button>
          </Link>
        </div>
      </header>
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="overflow-hidden rounded-lg bg-gray-900 border border-gray-800 shadow hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] hover:border-primary transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full bg-secondary-accent/10 px-2 py-1 text-xs font-medium text-secondary-accent ring-1 ring-inset ring-secondary-accent/20">
                      Article
                    </span>
                    <span className="text-sm text-gray-400">{post.date}</span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-xl font-bold text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-base text-gray-400 line-clamp-3">
                      {post.content}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-primary border border-primary/30">
                        {post.author[0]}
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-300">
                        {post.author}
                      </span>
                    </div>
                    <Button variant="link" className="px-0 text-secondary-accent hover:text-primary transition-colors">
                      Read more //
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
