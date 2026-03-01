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
    <article className="group relative bg-gray-900 rounded-xl shadow-lg hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] hover:border-primary transition-all duration-300 border border-gray-800 overflow-hidden flex flex-col h-full hover:-translate-y-1">
      {/* Date Badge */}
      {post.created_at && (
        <time dateTime={new Date(post.created_at).toISOString()} className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-sm border border-primary/40 text-xs font-mono text-primary shadow-sm tracking-tight">
          {new Date(post.created_at).toLocaleDateString()}
        </time>
      )}

      {/* Image Section */}
      <div className="relative w-full h-[400px] overflow-hidden bg-black">
        {post.imageSource ? (
          <Image
            src={post.imageSource}
            alt={post.heading}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-900 border-b border-gray-800">
            <span className="text-sm font-mono">{'<NoImage />'}</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-grow p-5 space-y-3">
        <div className="space-y-1">
          {post.subheading && (
            <p className="text-xs font-semibold tracking-wide text-secondary-accent uppercase font-mono">
              // {post.subheading}
            </p>
          )}
          <h3 className="text-xl font-bold text-white leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.heading}
          </h3>
        </div>

        <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed flex-grow">
          {post.description}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 bg-gray-800/50 text-xs font-mono text-primary rounded-sm border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                #{tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="text-xs text-gray-500 self-center font-mono">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-gray-800 flex justify-end gap-2 mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
