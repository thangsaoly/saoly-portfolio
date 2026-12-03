import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { MatrixBackground } from "../ui/MatrixBackground";

const ABOUT_HIGHLIGHTS = [
  { icon: Layers, label: "Specialty", value: "Full-Stack & Android" },
  { icon: Code2, label: "Core Stack", value: "React · Java · Kotlin" },
  { icon: GraduationCap, label: "Education", value: "BSc CS @ CADT" },
  { icon: Briefcase, label: "Availability", value: "Open to Work" },
];

// Roles to cycle through
const ROLES = ["Full Stack Developer", "Android Developer"];

// Typewriter hook: types → pauses → erases → next role
function useTypewriter(words, { typeSpeed = 80, deleteSpeed = 45, pause = 1600 } = {}) {
  const [displayed, setDisplayed] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[roleIndex];

    if (!deleting && charIndex < current.length) {
      // Still typing
      const t = setTimeout(() => setCharIndex((c) => c + 1), typeSpeed);
      return () => clearTimeout(t);
    }

    if (!deleting && charIndex === current.length) {
      // Fully typed — pause then start deleting
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex > 0) {
      // Still deleting
      const t = setTimeout(() => setCharIndex((c) => c - 1), deleteSpeed);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex === 0) {
      // Fully deleted — move to next word
      setDeleting(false);
      setRoleIndex((r) => (r + 1) % words.length);
    }
  }, [charIndex, deleting, roleIndex, words, typeSpeed, deleteSpeed, pause]);

  useEffect(() => {
    setDisplayed(words[roleIndex].slice(0, charIndex));
  }, [charIndex, roleIndex, words]);

  return displayed;
}

export default function Hero() {
  const role = useTypewriter(ROLES);
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-12 pt-28 pb-16 lg:py-24"
    >
      {/* Ambient Matrix Background with gentle fade */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <MatrixBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </div>

      <div className="relative z-10 max-w-7xl xl:max-w-[1420px] mx-auto w-full">
        {/* Invisible layout / Whitespace 2-page book spread */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">
          
          {/* Page 1 (Left): Hero Profile */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            {/* Availability status badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className={cn(
                "inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-6",
                "bg-white/[0.05] border border-white/10 backdrop-blur-md",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-status shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              <span className="text-xs sm:text-[13px] font-medium text-neutral-200 tracking-tight">
                Open for Work
              </span>
              <span aria-hidden="true" className="hidden sm:block h-3 w-px bg-white/15" />
              <span className="hidden sm:inline text-xs text-neutral-400">
                Internships · Part-time · Freelance
              </span>
            </motion.div>

            {/* Name Heading (scaled up to match 110% zoom look) */}
            <h1 className="text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-primary pb-2">
                Thang Saoly 
              </span>
            </h1>
            
            {/* Title / Role — animated typewriter */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-neutral-400 font-light mb-6 flex items-center min-h-[1.75rem] sm:min-h-[2rem] lg:min-h-[2.5rem] whitespace-nowrap">
              {/* \u200b keeps the span from collapsing to 0 height when role is empty */}
              <span>{role || "\u200b"}</span>
              <span className="inline-block w-0.5 h-6 bg-primary ml-1 align-middle animate-blink" />
            </h2>

            {/* Pitch / Summary */}
            <p className="text-base sm:text-lg text-neutral-400 max-w-xl mb-9 leading-relaxed">
              Crafting modern web applications, scalable backend systems, and exceptional user experiences. Bridging the gap between beautiful design and robust engineering.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-start gap-4">
              <Button asChild className="group">
                <a href="#projects">
                  View Projects
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="#contact">
                  Contact Me
                </a>
              </Button>
            </div>

            {/* Quick links */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.15em] text-neutral-500">
              <a
                href="https://github.com/thangsaoly"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-primary"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href="https://linkedin.com/in/thang-saoly"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-primary"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 transition-colors hover:text-primary"
              >
                Email <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>

          {/* Page 2 (Right): Behind the Code */}
          <motion.div
            id="about"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="scroll-mt-28"
          >
            <div className="relative rounded-3xl border border-white/10 bg-neutral-950/65 backdrop-blur-md p-6 sm:p-8 shadow-2xl shadow-black/40 overflow-hidden">
              {/* Subtle top amber hairline accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              />

              {/* Eyebrow + Location */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-5 border-b border-white/10">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  <span className="text-primary/40">// </span>behind the code
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-400">
                  <MapPin size={12} className="text-primary/80" />
                  Phnom Penh, KH
                </span>
              </div>

              {/* Tighter heading so Hero name stays #1 */}
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug mb-4">
                <span className="text-foreground">Engineer by craft.</span>{" "}
                <span className="text-neutral-400 font-semibold">
                  Architecting systems, shipping products.
                </span>
              </h2>

              {/* Grounded, concrete bio */}
              <div className="space-y-3.5 text-neutral-300 text-sm sm:text-[15px] leading-relaxed mb-6">
                <p>
                  I’m a Computer Science student at{" "}
                  <span className="text-foreground font-medium">CADT</span>{" "}
                  focused on building end-to-end software — from full-stack web
                  platforms in React, Node.js, and Spring Boot to native Android
                  apps in Kotlin and Jetpack Compose.
                </p>
                <p className="text-neutral-400">
                  From transactional backends to responsive mobile UIs, I care about software that feels fast, reads cleanly, and holds up in production.
                </p>
              </div>

              {/* Compact 2x2 Signal Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <StatCard
                    key={item.label}
                    icon={item.icon}
                    title={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue — desktop only */}
      <a
        href="#skills"
        aria-label="Scroll to skills"
        className="hidden lg:flex absolute bottom-7 right-8 z-10 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 hover:text-primary transition-colors animate-scroll-cue"
      >
        Scroll <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

function StatCard({ icon: Icon, title, value, className }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn(
        "group flex items-start gap-3 p-3.5 rounded-xl border transition-colors",
        "bg-white/[0.025] border-white/[0.06] hover:border-primary/35 hover:bg-white/[0.04]",
        className
      )}
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-0.5">
          {title}
        </div>
        <div className="text-sm font-semibold text-foreground truncate">
          {value}
        </div>
      </div>
    </motion.div>
  );
}
