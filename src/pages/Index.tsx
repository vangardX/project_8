import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/blog/Header";
import Footer from "@/components/blog/Footer";
import FeaturedPost from "@/components/blog/FeaturedPost";
import BlogCard from "@/components/blog/BlogCard";
import CategoryBadge from "@/components/blog/CategoryBadge";
import { blogPosts, categories } from "@/data/blogData";
import { useArticles } from "@/hooks/useArticles";

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const { userArticles } = useArticles();

  const selectedCategory = searchParams.get("category") || "All";

  // Combine user articles with sample articles
  const allPosts = useMemo(() => [...userArticles, ...blogPosts], [userArticles]);

  const featuredPost = allPosts.find((post) => post.featured);
  const regularPosts = allPosts.filter((post) => !post.featured);

  const filteredPosts = useMemo(() => {
    let posts = regularPosts;

    if (selectedCategory !== "All") {
      posts = posts.filter((post) => post.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return posts;
  }, [regularPosts, selectedCategory, searchQuery]);

  const handleCategoryChange = (category: string) => {
    if (category === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={setSearchQuery} />

      <main className="container mx-auto px-4 py-8">
        {/* Featured Post */}
        {featuredPost && !searchQuery && selectedCategory === "All" && (
          <div className="animate-fade-up">
            <FeaturedPost post={featuredPost} />
          </div>
        )}

        {/* Category Filter */}
        <section className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-display">
              {searchQuery
                ? `Search results for "${searchQuery}"`
                : selectedCategory === "All"
                ? "Latest Articles"
                : selectedCategory}
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((category) => (
              <CategoryBadge
                key={category}
                category={category}
                active={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
              />
            ))}
          </div>
        </section>

        {/* Blog Grid */}
        <section className="mt-8">
          {filteredPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-caption">
                No articles found. Try a different search or category.
              </p>
            </div>
          )}
        </section>

        {/* Newsletter Section */}
        <section className="mt-16 rounded-2xl gradient-warm p-8 md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-display">
              Stay Inspired
            </h2>
            <p className="mt-4 text-body">
              Get the best articles delivered straight to your inbox every week.
              No spam, just great content.
            </p>
            <form className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-caption focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-80"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
