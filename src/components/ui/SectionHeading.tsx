import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        align === "center" && "text-center",
        className,
      )}
    >
      <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-neutral-500 md:text-base">{subtitle}</p>
      )}
      <div
        className={cn(
          "mt-3 h-0.5 w-12 bg-accent",
          align === "center" && "mx-auto",
        )}
      />
    </div>
  );
}
