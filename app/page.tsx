import { FeedClient } from "@/components/feed-client";

// Revalidate slightly to keep feed fresh but cashable
export const revalidate = 60; 

// Initial fetch happens on the server for SEO
async function getInitialPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/post?limit=10&offset=0`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) {
      return [];
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching initial posts for SEO", error);
    return [];
  }
}

export default async function FeedPage() {
  const initialPosts = await getInitialPosts();

  return (
    <div className="min-h-screen bg-light-background">
      <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
        <div className="container flex h-14 items-center justify-between mx-auto px-4 md:px-8">
          <div className="font-bold text-xl text-primary font-mono tracking-tighter shadow-primary drop-shadow-[0_0_8px_rgba(0,255,65,0.5)]">
            {">_"} CyberSec & Tech Feed
          </div>
        </div>
      </header>
      <main className="container mx-auto max-w-2xl py-8 px-4">
        <FeedClient initialPosts={initialPosts} />
      </main>
    </div>
  );
}
