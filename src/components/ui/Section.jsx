import { cn } from "../../lib/utils";
import { Reveal } from "./Reveal";

export function Section({ id, className, children, title, subtitle }) {
  return (
    <section
      id={id}
      className={cn("py-24 sm:py-28 px-4 md:px-12 max-w-7xl mx-auto", className)}
    >
      {(title || subtitle) && (
        <Reveal className="text-center mb-14 sm:mb-16">
          {title && (
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              {subtitle}
            </p>
          )}
        </Reveal>
      )}
      {children}
    </section>
  );
}
