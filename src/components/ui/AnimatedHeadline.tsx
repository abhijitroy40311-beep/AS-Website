import { cn } from "@/lib/cn";

interface AnimatedHeadlineProps {
  lines: Array<{
    text: string;
    className?: string;
  }>;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}

/**
 * Immediate-paint LCP headline:
 * Renders text at opacity 1 on the very first frame with a subtle CSS-only GPU slide
 * so hero Largest Contentful Paint is never blocked by JS hydration or hidden opacity.
 */
export function AnimatedHeadline({
  lines,
  as = "h1",
  className,
}: AnimatedHeadlineProps) {
  const Tag = as;

  return (
    <Tag className={cn("font-display tracking-[-0.03em]", className)}>
      {lines.map((line, index) => (
        <span key={line.text} className="block overflow-hidden pb-[0.06em]">
          <span
            style={{ animationDelay: `${index * 60}ms` }}
            className={cn("hero-lcp-line block", line.className)}
          >
            {line.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
