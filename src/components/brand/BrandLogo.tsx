import { cn } from "@/lib/cn";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  subtitle?: string;
  tone?: "light" | "dark";
}

const sizeMap = {
  sm: { width: 42, height: 22, title: "text-[17px]", sub: "text-[9px]" },
  md: { width: 48, height: 25, title: "text-[20px]", sub: "text-[9px]" },
  lg: { width: 64, height: 33, title: "text-2xl", sub: "text-[10px]" },
};

export function BrandLogo({
  className,
  showWordmark = true,
  size = "md",
  subtitle,
  tone = "light",
}: BrandLogoProps) {
  const s = sizeMap[size];
  const isDarkInk = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      {isDarkInk ? (
        <span className="inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-sm bg-brand-dark px-1.5">
          <img
            src="/brand/as-logo.svg"
            alt="Avijit Sarkar logo"
            width={s.width - 8}
            height={s.height - 4}
            decoding="async"
            className="shrink-0 object-contain"
          />
        </span>
      ) : (
        <img
          src="/brand/as-logo.svg"
          alt="Avijit Sarkar logo"
          width={s.width}
          height={s.height}
          decoding="async"
          className="shrink-0 object-contain"
        />
      )}
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif font-semibold tracking-[0.01em]",
              isDarkInk ? "text-brand-ink" : "text-brand-light",
              s.title
            )}
          >
            Avijit Sarkar
          </span>
          {subtitle && (
            <span
              className={cn(
                "mt-1 font-sans uppercase tracking-[0.2em]",
                isDarkInk ? "text-brand-ink-muted" : "text-brand-gold-light",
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
