import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Bookmark, Share2, Clock, Calendar } from "lucide-react";
import { useState, useMemo } from "react";
import Header from "@/components/blog/Header";
import Footer from "@/components/blog/Footer";
import BlogCard from "@/components/blog/BlogCard";
import AuthorAvatar from "@/components/blog/AuthorAvatar";
import CategoryBadge from "@/components/blog/CategoryBadge";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogData";
import { useArticles } from "@/hooks/useArticles";

const BlogPost = () => {
  const { id } = useParams();
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const { userArticles } = useArticles();

  // Combine all posts
  const allPosts = useMemo(() => [...userArticles, ...blogPosts], [userArticles]);

  const post = allPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header onSearch={() => {}} />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-4xl font-bold text-display">
            Article Not Found
          </h1>
          <p className="mt-4 text-body">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button className="mt-8">Return Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  // Convert markdown-style content to paragraphs
  const renderContent = (content: string) => {
    const sections = content.split("\n\n");
    return sections.map((section, index) => {
      if (section.startsWith("## ")) {
        return (
          <h2 key={index} className="mt-12 mb-4 font-display text-2xl font-bold text-display">
            {section.replace("## ", "")}
          </h2>
        );
      }
      if (section.startsWith("> ")) {
        return (
          <blockquote
            key={index}
            className="my-8 border-l-4 border-primary pl-6 italic text-caption"
          >
            {section.replace("> ", "")}
          </blockquote>
        );
      }
      if (section.startsWith("- ")) {
        const items = section.split("\n").map((item) => item.replace("- ", ""));
        return (
          <ul key={index} className="my-6 list-disc pl-6 space-y-2 text-body">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={index} className="text-body leading-relaxed mb-6">
          {section}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={() => {}} />

      <article>
        {/* Hero Image */}
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4">
          <div className="relative -mt-32 mx-auto max-w-3xl">
            {/* Back Link */}
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 text-sm text-caption transition-colors hover:text-display"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to articles
            </Link>

            {/* Article Header */}
            <header className="rounded-2xl bg-card p-8 shadow-elevated">
              <div className="flex items-center gap-4">
                <CategoryBadge category={post.category} size="sm" />
                <div className="flex items-center gap-4 text-sm text-caption">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formattedDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readingTime} min read
                  </span>
                </div>
              </div>

              <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-display md:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <p className="mt-4 text-lg text-body">{post.excerpt}</p>

              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <AuthorAvatar author={post.author} size="lg" showBio />

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleLike}
                    className={liked ? "text-red-500" : "text-caption"}
                  >
                    <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
                  </Button>
                  <span className="text-sm text-caption">
                    {post.likes + likeCount}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setBookmarked(!bookmarked)}
                    className={bookmarked ? "text-primary" : "text-caption"}
                  >
                    <Bookmark
                      className={`h-5 w-5 ${bookmarked ? "fill-current" : ""}`}
                    />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-caption">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </header>

            {/* Article Body */}
            <div className="prose-blog mt-12 px-4 md:px-8">
              {renderContent(post.content)}
            </div>

            {/* Tags */}
            <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Card */}
            <div className="mt-12 rounded-xl bg-secondary/50 p-6">
              <div className="flex items-start gap-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-semibold text-display">
                    Written by {post.author.name}
                  </h3>
                  <p className="mt-1 text-body">{post.author.bio}</p>
                  <p className="mt-2 text-sm text-caption">
                    {post.author.followers.toLocaleString()} followers
                  </p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Follow
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pb-16">
              <h2 className="font-display text-2xl font-bold text-display">
                More in {post.category}
              </h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.id} post={relatedPost} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
