import { cn } from "@/lib/cn";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  subtitle?: string;
}

const sizeMap = {
  sm: { width: 44, height: 23, title: "text-sm", sub: "text-[9px]" },
  md: { width: 52, height: 27, title: "text-[15px]", sub: "text-[10px]" },
  lg: { width: 68, height: 35, title: "text-xl", sub: "text-[11px]" },
};

export function BrandLogo({
  className,
  showWordmark = true,
  size = "md",
  subtitle,
}: BrandLogoProps) {
  const s = sizeMap[size];

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <img
        src="/brand/as-logo.svg"
        alt="Avijit Sarkar logo"
        width={s.width}
        height={s.height}
        decoding="async"
        className="shrink-0 object-contain"
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-semibold tracking-[-0.02em] text-white",
              s.title
            )}
          >
            Avijit Sarkar
          </span>
          {subtitle && (
            <span
              className={cn(
                "mt-1 font-mono uppercase tracking-[0.16em] text-brand-muted",
                s.sub
              )}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
