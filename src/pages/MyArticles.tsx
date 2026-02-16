import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, PenLine, Trash2, FileText, Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useArticles } from "@/hooks/useArticles";
import { useToast } from "@/hooks/use-toast";
import { blogPosts } from "@/data/blogData";
import { useRef } from "react";

const MyArticles = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    userArticles,
    drafts,
    deleteDraft,
    deleteArticle,
    exportData,
    importData,
  } = useArticles();

  const allPublishedArticles = [...userArticles, ...blogPosts];

  const handleDeleteDraft = (id: string, title: string) => {
    deleteDraft(id);
    toast({
      title: "Draft deleted",
      description: `"${title}" has been removed.`,
    });
  };

  const handleDeleteArticle = (id: string, title: string) => {
    deleteArticle(id);
    toast({
      title: "Article deleted",
      description: `"${title}" has been removed.`,
    });
  };

  const handleExport = () => {
    exportData();
    toast({
      title: "Export complete",
      description: "Your articles have been downloaded as JSON.",
    });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importData(file);
      toast({
        title: "Import complete",
        description: "Articles have been imported successfully.",
      });
    } catch {
      toast({
        title: "Import failed",
        description: "Could not parse the JSON file.",
        variant: "destructive",
      });
    }
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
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
            <span className="font-display text-lg font-semibold text-display">
              My Articles
            </span>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              onChange={handleImport}
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Link to="/write">
              <Button className="gap-2">
                <PenLine className="h-4 w-4" />
                New Article
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-4 py-8">
        {/* Drafts Section */}
        <section>
          <h2 className="font-display text-2xl font-bold text-display">
            Drafts
          </h2>
          {drafts.length > 0 ? (
            <div className="mt-4 space-y-3">
              {drafts.map((draft) => (
                <div
                  key={draft.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-all hover:shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                      <FileText className="h-5 w-5 text-caption" />
                    </div>
                    <div>
                      <h3 className="font-medium text-display">
                        {draft.title || "Untitled"}
                      </h3>
                      <p className="text-sm text-caption">
                        Last saved {formatDate(draft.lastSaved)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/write?edit=${draft.id}`}>
                      <Button variant="outline" size="sm">
                        Continue editing
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteDraft(draft.id, draft.title)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border p-8 text-center">
              <FileText className="mx-auto h-10 w-10 text-caption" />
              <p className="mt-2 text-body">No drafts yet</p>
              <Link to="/write">
                <Button variant="outline" className="mt-4">
                  Start writing
                </Button>
              </Link>
            </div>
          )}
        </section>

        {/* Published Section */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-display">
            Your Published Articles
          </h2>
          {userArticles.length > 0 ? (
            <div className="mt-4 space-y-3">
              {userArticles.map((article) => (
                <div
                  key={article.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-all hover:shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    {article.coverImage && (
                      <img
                        src={article.coverImage}
                        alt=""
                        className="h-16 w-24 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <Link
                        to={`/post/${article.id}`}
                        className="font-medium text-display hover:text-primary transition-colors"
                      >
                        {article.title}
                      </Link>
                      <p className="text-sm text-caption">
                        Published {formatDate(article.publishedAt)} • {article.readingTime} min read
                      </p>
                      <div className="mt-1 flex items-center gap-3 text-xs text-caption">
                        <span>❤️ {article.likes}</span>
                        <span>🔖 {article.bookmarks}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleDeleteArticle(article.id, article.title)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border p-8 text-center">
              <p className="text-body">You haven't published any articles yet</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default MyArticles;
