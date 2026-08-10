import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center mx-auto")}>
      <div className={cn("eyebrow mb-4", align === "center" && "justify-center")}>
        {eyebrow}
      </div>
      <h2 className="font-display text-h2 font-bold leading-[1.05] tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-xl text-base leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
