import { cn } from "../../lib/utils";

export function Textarea({ className, error, ref, ...props }) {
  return (
    <textarea
      ref={ref}
      aria-invalid={error ? "true" : undefined}
      className={cn(
        "w-full px-4 py-3 rounded-xl border bg-neutral-950/60 text-sm sm:text-[15px] text-foreground placeholder:text-neutral-400/70 focus:outline-none transition-colors resize-none",
        error
          ? "border-red-500/80 focus:border-red-400 focus:ring-2 focus:ring-red-500/25"
          : "border-white/10 hover:border-white/20 focus:border-primary focus:ring-2 focus:ring-primary/20",
        className
      )}
      {...props}
    />
  );
}
