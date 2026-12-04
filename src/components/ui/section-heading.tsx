import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "", className)}>
      <p className={cn("eyebrow", light && "border-white/20 bg-white/10 text-cyan")}>{eyebrow}</p>
      <h2 className={cn("section-title mt-5", light && "text-white")}>{title}</h2>
      {subtitle ? (
        <p className={cn("section-subtitle", align === "center" && "mx-auto", light && "text-slate-300")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
