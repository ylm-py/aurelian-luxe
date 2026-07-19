import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/** Consistent heading treatment used at the top of nearly every homepage
 * and category section (eyebrow + Playfair Display headline). */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && <p className="label-tracking text-on-surface-variant text-xs">{eyebrow}</p>}
      <h2 className="font-display text-on-surface text-[28px] leading-[1.3] md:text-[32px]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-on-surface-variant max-w-2xl text-sm md:text-base",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
