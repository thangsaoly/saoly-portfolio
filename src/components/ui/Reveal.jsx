import { motion, useReducedMotion } from "framer-motion";

/**
 * Signature blur-reveal entrance: content emerges from a soft defocus
 * as it scrolls into view, while respecting reduced-motion preferences.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  blur = 10,
  once = true,
  className,
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
