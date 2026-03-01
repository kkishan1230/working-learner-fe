import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

export interface Post {
  id: number;
  heading: string;
  subheading?: string;
  description: string;
  imageSource?: string;
  link?: string;
  captions?: string[];
  tags?: string[];
  created_at?: string;
  author?: { username: string } | string;
}

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: Omit<Post, "id" | "created_at" | "author">) => void;
  initialData?: Post | null;
}

export function PostModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: PostModalProps) {
  const [heading, setHeading] = useState(initialData?.heading || "");
  const [subheading, setSubheading] = useState(initialData?.subheading || "");
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [imageSource, setImageSource] = useState(
    initialData?.imageSource || "",
  );
  const [link, setLink] = useState(initialData?.link || "");
  const [tags, setTags] = useState(initialData?.tags?.join(", ") || "");

  useEffect(() => {
    if (initialData) {
      setHeading(initialData.heading || "");
      setSubheading(initialData.subheading || "");
      setDescription(initialData.description || "");
      setImageSource(initialData.imageSource || "");
      setLink(initialData.link || "");
      setTags(initialData.tags?.join(", ") || "");
    } else {
      setHeading("");
      setSubheading("");
      setDescription("");
      setImageSource("");
      setLink("");
      setTags("");
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      heading,
      subheading,
      description,
      imageSource,
      link,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Post" : "Create New Post"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="heading"
              className="block text-sm font-medium text-gray-700"
            >
              Heading
            </label>
            <Input
              id="heading"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              required
              placeholder="Enter post heading"
            />
          </div>
          <div>
            <label
              htmlFor="subheading"
              className="block text-sm font-medium text-gray-700"
            >
              Subheading
            </label>
            <Input
              id="subheading"
              value={subheading}
              onChange={(e) => setSubheading(e.target.value)}
              placeholder="Enter post subheading"
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700"
            >
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter post description"
            />
          </div>
          <div>
            <label
              htmlFor="imageSource"
              className="block text-sm font-medium text-gray-700"
            >
              Image Source URL
            </label>
            <Input
              id="imageSource"
              value={imageSource}
              onChange={(e) => setImageSource(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div>
            <label
              htmlFor="link"
              className="block text-sm font-medium text-gray-700"
            >
              Link
            </label>
            <Input
              id="link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label
              htmlFor="tags"
              className="block text-sm font-medium text-gray-700"
            >
              Tags (comma separated)
            </label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="tag1, tag2"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{initialData ? "Update" : "Create"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
