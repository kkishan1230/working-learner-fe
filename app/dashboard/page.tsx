"use client";

import { Button } from "@/components/ui/button";
import { PostModal, type Post } from "@/components/post-modal";
import { useState, useEffect } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { authStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { PostCard } from "@/components/post-card";

export default function DashboardPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authStore.isAuthenticated()) {
      router.push("/login");
      return;
    }
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await api.get("/post");
      setPosts(data);
    } catch (error) {
      console.error("Failed to fetch posts", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (
    data: Omit<Post, "id" | "created_at" | "author">,
  ) => {
    try {
      const newPost = await api.post("/post", data);
      setPosts([newPost, ...posts]);
    } catch (error) {
      console.error("Failed to create post", error);
      alert("Failed to create post");
    }
  };

  const handleUpdate = async (
    data: Omit<Post, "id" | "created_at" | "author">,
  ) => {
    if (!editingPost) return;
    try {
      const updated = await api.patch(`/post/${editingPost.id}`, data);
      // The backend `update` might return UpdateResult, so we might need to rely on the data sent or re-fetch.
      // Assuming we want to optimistic update or use the returned data if possible.
      // If the backend returns the updated entity, great. If not, we merge manually.
      // Let's assume standard NestJS pattern where verify if it returns the object.
      // If `api.patch` returns the updated object:
      const updatedPost = { ...editingPost, ...data }; // Fallback optimistic
      // Re-fetching is safer usually, or correct response handling.
      // Let's re-fetch for simplicity or just update state.

      const updatedPosts = posts.map((p) =>
        p.id === editingPost.id ? { ...p, ...data } : p,
      );
      setPosts(updatedPosts);
      setEditingPost(null);
      fetchPosts(); // Sync with server to be sure
    } catch (error) {
      console.error("Failed to update post", error);
      alert("Failed to update post");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/post/${id}`);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Failed to delete post", error);
      alert("Failed to delete post");
    }
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const openEditModal = (post: Post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-background">
      <header className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight text-accent">
            Admin Dashboard
          </h1>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="outline">View Feed</Button>
            </Link>
            <Button
              variant="ghost"
              onClick={() => {
                authStore.removeToken();
                router.push("/");
              }}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          <div className="flex justify-end mb-6">
            <Button onClick={openCreateModal}>
              <Plus className="mr-2 h-4 w-4" /> Create New Post
            </Button>
          </div>

          <div className="grid gap-6">
            {posts.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                No posts found. Create one to get started.
              </div>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </div>
      </main>

      <PostModal
        key={editingPost?.id || "create"}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={editingPost ? handleUpdate : handleCreate}
        initialData={editingPost}
      />
    </div>
  );
}
