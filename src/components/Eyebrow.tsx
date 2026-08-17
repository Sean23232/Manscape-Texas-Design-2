import { cn } from "../utils/cn";

export function Eyebrow({
  children,
  className,
  centered,
}: {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-gold",
        centered && "justify-center",
        className
      )}
    >
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="font-display text-xs font-500 uppercase tracking-[0.35em]">
        {children}
      </span>
      {centered && (
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70" />
      )}
    </div>
  );
}
