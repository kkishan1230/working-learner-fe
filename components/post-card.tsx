// PostCard.tsx
import React from "react";
import { Pencil, Trash2 } from "lucide-react"; // Icon library
import { Button } from "./ui/button";
import Image from "next/image";
import { Post } from "./post-modal";

// Define the TypeScript type for a post
// export interface Post {
//   id: string | number;
//   heading: string;
//   description: string;
//   subheading?: string;
//   tags?: string[];
//   imageSource?: string;
//   link?: string;
//   captions?: string[];
// }

interface PostCardProps {
  post: Post;
  onEdit?: (post: Post) => void;
  onDelete?: (id: number) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onEdit,
  onDelete,
}) => {
  return (
    <article className="group relative bg-white rounded-xl shadow-sm hover:shadow-md hover:border-blue-500/50 transition-all duration-300 border border-gray-200 overflow-hidden flex flex-col h-full hover:-translate-y-1">
      {/* Date Badge */}
      {post.created_at && (
        <time dateTime={new Date(post.created_at).toISOString()} className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md border border-gray-200 text-xs font-semibold text-gray-700 shadow-sm tracking-tight">
          {new Date(post.created_at).toLocaleDateString()}
        </time>
      )}

      {/* Image Section */}
      <div className="relative w-full h-[400px] overflow-hidden bg-gray-100">
        {post.imageSource ? (
          <Image
            src={post.imageSource}
            alt={post.heading}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50 border-b border-gray-100">
            <span className="text-sm">No Image Provided</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-grow p-6 space-y-4">
        <div className="space-y-2">
          {post.subheading && (
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              {post.subheading}
            </p>
          )}
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.heading}
          </h3>
        </div>

        <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed flex-grow">
          {post.description}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-gray-100 text-xs font-medium text-gray-600 rounded-md border border-gray-200 hover:bg-gray-200 transition-colors"
              >
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="text-xs text-gray-500 self-center">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(post);
            }}
            className="h-8 w-8 text-gray-500 hover:text-primary hover:bg-primary/10 rounded-sm"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(post.id);
            }}
            className="h-8 w-8 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-sm"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
};
