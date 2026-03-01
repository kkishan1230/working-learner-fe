"use client";

import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

import { api } from "@/lib/api";
import { PostCard } from "@/components/post-card";

interface Post {
  id: number;
  heading: string;
  description: string;
  subheading?: string;
  tags?: string[];
  author: { username: string } | string;
  created_at: string;
}

interface FeedClientProps {
  initialPosts: Post[];
}

export function FeedClient({ initialPosts }: FeedClientProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(initialPosts.length === 10 ? 2 : 1);
  const [hasMore, setHasMore] = useState(initialPosts.length === 10);
  const { ref, inView } = useInView();

  const loadMorePosts = async () => {
    try {
      const limit = 10;
      const offset = (page - 1) * limit;
      const newPosts: Post[] = await api.get(
        `/post?limit=${limit}&offset=${offset}`,
      );

      if (!newPosts || newPosts.length < limit) {
        setHasMore(false);
      }

      if (newPosts && newPosts.length > 0) {
        setPosts((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const uniqueNewPosts = newPosts.filter((p) => !existingIds.has(p.id));
          return [...prev, ...uniqueNewPosts];
        });
        setPage((prev) => prev + 1);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      setHasMore(false);
    }
  };

  useEffect(() => {
    if (inView && hasMore) {
      loadMorePosts();
    }
  }, [inView, hasMore]);

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {hasMore && (
        <div ref={ref} className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )}

      {!hasMore && (
        <div className="text-center py-8 text-gray-500">
          You have reached the end of the feed.
        </div>
      )}
    </div>
  );
}
