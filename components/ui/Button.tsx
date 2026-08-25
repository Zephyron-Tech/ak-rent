import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] px-6 py-3 text-sm font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px";

const variants = {
  primary:
    "border border-accent bg-accent text-[#141416] hover:border-accent-soft hover:bg-accent-soft",
  ghost:
    "border border-border-strong bg-background/70 text-foreground backdrop-blur-sm hover:border-foreground hover:bg-foreground hover:text-background",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
