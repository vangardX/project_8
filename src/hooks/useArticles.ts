import { useState, useEffect } from "react";
import { BlogPost, Author } from "@/data/blogData";

const STORAGE_KEY = "inkwell_articles";
const DRAFTS_KEY = "inkwell_drafts";

export interface DraftArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  lastSaved: string;
}

const defaultAuthor: Author = {
  id: "current-user",
  name: "You",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
  bio: "Writer on Inkwell",
  followers: 0,
};

export const useArticles = () => {
  const [userArticles, setUserArticles] = useState<BlogPost[]>([]);
  const [drafts, setDrafts] = useState<DraftArticle[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedArticles = localStorage.getItem(STORAGE_KEY);
    const savedDrafts = localStorage.getItem(DRAFTS_KEY);
    
    if (savedArticles) {
      setUserArticles(JSON.parse(savedArticles));
    }
    if (savedDrafts) {
      setDrafts(JSON.parse(savedDrafts));
    }
  }, []);

  // Save articles to localStorage
  const saveArticlesToStorage = (articles: BlogPost[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    setUserArticles(articles);
  };

  // Save drafts to localStorage
  const saveDraftsToStorage = (drafts: DraftArticle[]) => {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    setDrafts(drafts);
  };

  // Calculate reading time based on word count
  const calculateReadingTime = (content: string): number => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  };

  // Generate unique ID
  const generateId = () => `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Save or update draft
  const saveDraft = (draft: Partial<DraftArticle> & { id?: string }): string => {
    const existingIndex = drafts.findIndex((d) => d.id === draft.id);
    const draftId = draft.id || generateId();
    
    const newDraft: DraftArticle = {
      id: draftId,
      title: draft.title || "Untitled",
      excerpt: draft.excerpt || "",
      content: draft.content || "",
      coverImage: draft.coverImage || "",
      category: draft.category || "Lifestyle",
      tags: draft.tags || [],
      lastSaved: new Date().toISOString(),
    };

    let updatedDrafts: DraftArticle[];
    if (existingIndex >= 0) {
      updatedDrafts = [...drafts];
      updatedDrafts[existingIndex] = newDraft;
    } else {
      updatedDrafts = [newDraft, ...drafts];
    }

    saveDraftsToStorage(updatedDrafts);
    return draftId;
  };

  // Publish article from draft
  const publishArticle = (draft: DraftArticle): BlogPost => {
    const newArticle: BlogPost = {
      id: draft.id,
      title: draft.title,
      excerpt: draft.excerpt,
      content: draft.content,
      coverImage: draft.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=600&fit=crop",
      author: defaultAuthor,
      category: draft.category,
      tags: draft.tags,
      publishedAt: new Date().toISOString().split("T")[0],
      readingTime: calculateReadingTime(draft.content),
      likes: 0,
      bookmarks: 0,
    };

    // Add to published articles
    const updatedArticles = [newArticle, ...userArticles];
    saveArticlesToStorage(updatedArticles);

    // Remove from drafts
    const updatedDrafts = drafts.filter((d) => d.id !== draft.id);
    saveDraftsToStorage(updatedDrafts);

    return newArticle;
  };

  // Delete draft
  const deleteDraft = (id: string) => {
    const updatedDrafts = drafts.filter((d) => d.id !== id);
    saveDraftsToStorage(updatedDrafts);
  };

  // Delete published article
  const deleteArticle = (id: string) => {
    const updatedArticles = userArticles.filter((a) => a.id !== id);
    saveArticlesToStorage(updatedArticles);
  };

  // Get draft by ID
  const getDraft = (id: string): DraftArticle | undefined => {
    return drafts.find((d) => d.id === id);
  };

  // Export all data as JSON
  const exportData = () => {
    const data = {
      articles: userArticles,
      drafts: drafts,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inkwell-articles-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import data from JSON
  const importData = (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.articles) {
            saveArticlesToStorage([...data.articles, ...userArticles]);
          }
          if (data.drafts) {
            saveDraftsToStorage([...data.drafts, ...drafts]);
          }
          resolve();
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  };

  return {
    userArticles,
    drafts,
    saveDraft,
    publishArticle,
    deleteDraft,
    deleteArticle,
    getDraft,
    exportData,
    importData,
  };
};
