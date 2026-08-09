import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl md:text-3xl",
  };

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 font-display font-semibold tracking-tight text-ink",
        sizes[size],
        className,
      )}
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-forest text-sm text-white shadow-[0_8px_20px_rgba(31,107,90,0.28)] transition group-hover:scale-105">
        CN
      </span>
      <span>CareerNest</span>
    </Link>
  );
}
