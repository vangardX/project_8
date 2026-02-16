import { cn } from "@/lib/utils";
import { Author } from "@/data/blogData";

interface AuthorAvatarProps {
  author: Author;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  showBio?: boolean;
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

const AuthorAvatar = ({
  author,
  size = "md",
  showName = true,
  showBio = false,
}: AuthorAvatarProps) => {
  return (
    <div className="flex items-center gap-3">
      <img
        src={author.avatar}
        alt={author.name}
        className={cn(
          "rounded-full object-cover ring-2 ring-background",
          sizeClasses[size]
        )}
      />
      {(showName || showBio) && (
        <div className="flex flex-col">
          {showName && (
            <span
              className={cn(
                "font-medium text-display",
                size === "sm" ? "text-sm" : "text-base"
              )}
            >
              {author.name}
            </span>
          )}
          {showBio && (
            <span className="text-sm text-caption line-clamp-1">
              {author.bio}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default AuthorAvatar;
