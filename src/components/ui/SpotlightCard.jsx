import { useRef } from "react";
import { cn } from "../../lib/utils";

/**
 * Lightweight mouse-tracked amber spotlight sheen.
 * Updates CSS variables directly on the DOM node — zero React re-renders.
 */
export function SpotlightCard({ children, className, as: Tag = "div", ...props }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn("group/spot relative overflow-hidden", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(251, 191, 36, 0.11), transparent 65%)",
        }}
      />
      {children}
    </Tag>
  );
}
