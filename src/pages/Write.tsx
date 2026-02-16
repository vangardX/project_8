import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Save, Send, Image, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useArticles, DraftArticle } from "@/hooks/useArticles";
import { categories } from "@/data/blogData";

const Write = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const { toast } = useToast();
  const { saveDraft, publishArticle, getDraft } = useArticles();

  const [articleId, setArticleId] = useState<string | null>(editId);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [tagsInput, setTagsInput] = useState("");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Load existing draft if editing
  useEffect(() => {
    if (editId) {
      const draft = getDraft(editId);
      if (draft) {
        setTitle(draft.title);
        setExcerpt(draft.excerpt);
        setContent(draft.content);
        setCoverImage(draft.coverImage);
        setCategory(draft.category);
        setTagsInput(draft.tags.join(", "));
      }
    }
  }, [editId, getDraft]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (title || content) {
        handleSaveDraft(true);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [title, content, excerpt, coverImage, category, tagsInput]);

  const handleSaveDraft = useCallback(
    (silent = false) => {
      if (!title && !content) {
        if (!silent) {
          toast({
            title: "Nothing to save",
            description: "Add a title or some content first.",
            variant: "destructive",
          });
        }
        return;
      }

      setIsSaving(true);
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t);

      const id = saveDraft({
        id: articleId || undefined,
        title,
        excerpt,
        content,
        coverImage,
        category,
        tags,
      });

      setArticleId(id);
      setLastSaved(new Date());
      setIsSaving(false);

      if (!silent) {
        toast({
          title: "Draft saved",
          description: "Your progress has been saved.",
        });
      }
    },
    [title, content, excerpt, coverImage, category, tagsInput, articleId, saveDraft, toast]
  );

  const handlePublish = () => {
    if (!title) {
      toast({
        title: "Title required",
        description: "Please add a title before publishing.",
        variant: "destructive",
      });
      return;
    }

    if (!content) {
      toast({
        title: "Content required",
        description: "Please add some content before publishing.",
        variant: "destructive",
      });
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t);

    const draft: DraftArticle = {
      id: articleId || `user-${Date.now()}`,
      title,
      excerpt: excerpt || content.slice(0, 150) + "...",
      content,
      coverImage,
      category,
      tags,
      lastSaved: new Date().toISOString(),
    };

    const article = publishArticle(draft);

    toast({
      title: "Article published! 🎉",
      description: "Your article is now live.",
    });

    navigate(`/post/${article.id}`);
  };

  const formatLastSaved = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="text-caption hover:text-display"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <span className="font-display text-lg font-semibold text-display">
                {articleId ? "Edit Article" : "New Article"}
              </span>
              {lastSaved && (
                <p className="flex items-center gap-1 text-xs text-caption">
                  <Clock className="h-3 w-3" />
                  Last saved at {formatLastSaved(lastSaved)}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => handleSaveDraft(false)}
              disabled={isSaving}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
            <Button onClick={handlePublish} className="gap-2">
              <Send className="h-4 w-4" />
              Publish
            </Button>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="container mx-auto max-w-4xl px-4 py-8">
        {/* Cover Image */}
        <div className="mb-8">
          {coverImage ? (
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl">
              <img
                src={coverImage}
                alt="Cover"
                className="h-full w-full object-cover"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-4 top-4"
                onClick={() => setCoverImage("")}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex aspect-[3/1] items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/30">
              <div className="text-center">
                <Image className="mx-auto h-10 w-10 text-caption" />
                <p className="mt-2 text-sm text-caption">Add cover image URL</p>
                <Input
                  placeholder="https://example.com/image.jpg"
                  className="mt-3 w-80"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* Title */}
        <Input
          placeholder="Article title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border-none bg-transparent font-display text-4xl font-bold text-display placeholder:text-caption/50 focus-visible:ring-0"
        />

        {/* Excerpt */}
        <Textarea
          placeholder="Write a brief excerpt or summary..."
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="mt-4 min-h-[60px] resize-none border-none bg-transparent text-lg text-body placeholder:text-caption/50 focus-visible:ring-0"
        />

        {/* Meta */}
        <div className="mt-6 flex flex-wrap gap-4 border-y border-border py-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-caption">Category:</span>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.filter((c) => c !== "All").map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-1 items-center gap-2">
            <span className="text-sm text-caption">Tags:</span>
            <Input
              placeholder="Design, Tech, Tutorial (comma separated)"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="flex-1"
            />
          </div>
        </div>

        {/* Content */}
        <Textarea
          placeholder="Write your article content here...

You can use markdown-style formatting:
## For headings
> For blockquotes
- For bullet points

Start writing to see your words come to life..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mt-6 min-h-[500px] resize-none border-none bg-transparent text-lg leading-relaxed text-body placeholder:text-caption/50 focus-visible:ring-0"
        />
      </main>
    </div>
  );
};

export default Write;
