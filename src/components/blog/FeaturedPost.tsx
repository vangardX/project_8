import { ArrowRight, Clock, Heart, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { BlogPost } from "@/data/blogData";
import AuthorAvatar from "./AuthorAvatar";
import CategoryBadge from "./CategoryBadge";
import { Button } from "@/components/ui/button";

interface FeaturedPostProps {
  post: BlogPost;
}

const FeaturedPost = ({ post }: FeaturedPostProps) => {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="relative overflow-hidden rounded-2xl gradient-hero">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[480px]">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent lg:from-transparent lg:via-transparent lg:to-background" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center px-6 pb-8 lg:py-12 lg:pl-0 lg:pr-12">
          <div className="mb-4 flex items-center gap-4">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Featured
            </span>
            <CategoryBadge category={post.category} size="sm" />
          </div>

          <h1 className="font-display text-3xl font-bold leading-tight text-display md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-body leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-6">
            <AuthorAvatar author={post.author} showBio />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-caption">
            <span>{formattedDate}</span>
            <span className="h-1 w-1 rounded-full bg-caption" />
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime} min read
            </span>
            <span className="h-1 w-1 rounded-full bg-caption" />
            <span className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              {post.likes}
            </span>
          </div>

          <div className="mt-8">
            <Link to={`/post/${post.id}`}>
              <Button size="lg" className="group gap-2">
                Read Article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPost;
