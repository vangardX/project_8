import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
}

const categoryColors: Record<string, string> = {
  Technology: "bg-blue-100 text-blue-700 hover:bg-blue-200",
  Design: "bg-rose-100 text-rose-700 hover:bg-rose-200",
  Lifestyle: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
  Culture: "bg-purple-100 text-purple-700 hover:bg-purple-200",
  Business: "bg-amber-100 text-amber-700 hover:bg-amber-200",
  Travel: "bg-cyan-100 text-cyan-700 hover:bg-cyan-200",
  All: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
};

const CategoryBadge = ({
  category,
  active = false,
  onClick,
  size = "md",
}: CategoryBadgeProps) => {
  const colorClass = categoryColors[category] || categoryColors.All;

  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full font-medium transition-all",
        colorClass,
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-4 py-1.5 text-sm",
        active && "ring-2 ring-primary ring-offset-2",
        onClick && "cursor-pointer"
      )}
    >
      {category}
    </button>
  );
};

export default CategoryBadge;
