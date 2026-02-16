import { useState } from "react";
import { Search, Menu, X, PenLine, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";

interface HeaderProps {
  onSearch: (query: string) => void;
}

const Header = ({ onSearch }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-display">
              Inkwell
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              className="text-sm font-medium text-body transition-colors hover:text-display"
            >
              Home
            </Link>
            <Link
              to="/?category=Technology"
              className="text-sm font-medium text-body transition-colors hover:text-display"
            >
              Technology
            </Link>
            <Link
              to="/?category=Design"
              className="text-sm font-medium text-body transition-colors hover:text-display"
            >
              Design
            </Link>
            <Link
              to="/?category=Lifestyle"
              className="text-sm font-medium text-body transition-colors hover:text-display"
            >
              Lifestyle
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 bg-secondary/50 lg:w-64"
                  autoFocus
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                    onSearch("");
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </form>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="text-body hover:text-display"
              >
                <Search className="h-5 w-5" />
              </Button>
            )}

            {/* My Articles */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/my-articles")}
              className="hidden text-body hover:text-display sm:flex"
            >
              <FileText className="h-5 w-5" />
            </Button>

            {/* Write Button */}
            <Button className="hidden gap-2 sm:flex" onClick={() => navigate("/write")}>
              <PenLine className="h-4 w-4" />
              Write
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                className="text-sm font-medium text-body transition-colors hover:text-display"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/?category=Technology"
                className="text-sm font-medium text-body transition-colors hover:text-display"
                onClick={() => setIsMenuOpen(false)}
              >
                Technology
              </Link>
              <Link
                to="/?category=Design"
                className="text-sm font-medium text-body transition-colors hover:text-display"
                onClick={() => setIsMenuOpen(false)}
              >
                Design
              </Link>
              <Link
                to="/?category=Lifestyle"
                className="text-sm font-medium text-body transition-colors hover:text-display"
                onClick={() => setIsMenuOpen(false)}
              >
                Lifestyle
              </Link>
              <Link
                to="/my-articles"
                className="text-sm font-medium text-body transition-colors hover:text-display"
                onClick={() => setIsMenuOpen(false)}
              >
                My Articles
              </Link>
              <Button className="mt-2 w-full gap-2" onClick={() => { setIsMenuOpen(false); navigate("/write"); }}>
                <PenLine className="h-4 w-4" />
                Write
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
