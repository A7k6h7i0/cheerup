import Link from "next/link";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  href?: string;
  variant?: "solid" | "overlay";
  className?: string;
}

export function CategoryBadge({
  category,
  href,
  variant = "solid",
  className,
}: CategoryBadgeProps) {
  const base = cn(
    "inline-block text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors md:text-xs",
    variant === "solid" &&
      "rounded-sm bg-accent px-2.5 py-1 text-white hover:bg-accent-dark",
    variant === "overlay" &&
      "bg-white/90 px-3 py-1.5 text-neutral-900 backdrop-blur-sm hover:bg-white",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {category}
      </Link>
    );
  }

  return <span className={base}>{category}</span>;
}
