import { Heart, Bookmark, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { BlogPost } from "@/data/blogData";
import AuthorAvatar from "./AuthorAvatar";
import CategoryBadge from "./CategoryBadge";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "horizontal";
}

const BlogCard = ({ post, variant = "default" }: BlogCardProps) => {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  if (variant === "horizontal") {
    return (
      <Link to={`/post/${post.id}`}>
        <article className="group flex gap-6 rounded-xl bg-card p-4 transition-all card-hover">
          <div className="relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-lg">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between py-1">
            <div>
              <CategoryBadge category={post.category} size="sm" />
              <h3 className="mt-2 font-display text-lg font-semibold text-display line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
            </div>
            <div className="flex items-center justify-between">
              <AuthorAvatar author={post.author} size="sm" />
              <div className="flex items-center gap-3 text-caption text-sm">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime} min
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={`/post/${post.id}`}>
      <article className="group overflow-hidden rounded-xl bg-card shadow-card transition-all card-hover">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <CategoryBadge category={post.category} size="sm" />
            <span className="flex items-center gap-1 text-xs text-caption">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime} min read
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold text-display line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-body line-clamp-2">{post.excerpt}</p>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <AuthorAvatar author={post.author} size="sm" />
            <div className="flex items-center gap-3 text-caption">
              <button className="flex items-center gap-1 transition-colors hover:text-primary">
                <Heart className="h-4 w-4" />
                <span className="text-xs">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 transition-colors hover:text-primary">
                <Bookmark className="h-4 w-4" />
                <span className="text-xs">{post.bookmarks}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
