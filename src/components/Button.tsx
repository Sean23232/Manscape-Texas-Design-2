import type { ReactNode } from "react";
import { cn } from "../utils/cn";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
  size?: "md" | "lg";
}

export function Button({
  href,
  children,
  variant = "solid",
  external = false,
  className,
  size = "md",
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 font-display font-medium uppercase tracking-[0.12em] transition-all duration-300 rounded-sm";
  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm sm:text-base",
  };
  const variants = {
    solid:
      "bg-gold text-ink border border-gold hover:bg-transparent hover:text-gold shadow-[0_0_0_rgba(201,162,75,0)] hover:shadow-[0_0_30px_rgba(201,162,75,0.25)]",
    outline:
      "bg-transparent text-gold border border-gold/60 hover:bg-gold hover:text-ink hover:border-gold",
  };

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        &#8594;
      </span>
    </a>
  );
}
