import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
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
import { SpotlightCard } from "../ui/SpotlightCard";

const ABOUT_HIGHLIGHTS = [
  { icon: Layers, label: "Specialty", value: "Full-Stack & Android" },
  { icon: Code2, label: "Core Stack", value: "React · Java · Kotlin" },
  { icon: GraduationCap, label: "Education", value: "BSc CS @ CADT" },
  { icon: Briefcase, label: "Availability", value: "Open to Work" },
];

// Roles to cycle through
const ROLES = ["Full Stack Developer", "Android Developer"];

// Starts with the first role fully visible so first paint is never cut off mid-word
function useTypewriter(words, { typeSpeed = 75, deleteSpeed = 42, pause = 2200 } = {}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[roleIndex];

    if (!deleting && charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), typeSpeed);
      return () => clearTimeout(t);
    }

    if (!deleting && charIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex > 0) {
      const t = setTimeout(() => setCharIndex((c) => c - 1), deleteSpeed);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex === 0) {
      const t = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((r) => (r + 1) % words.length);
      }, 240);
      return () => clearTimeout(t);
    }
  }, [charIndex, deleting, roleIndex, words, typeSpeed, deleteSpeed, pause]);

  return words[roleIndex].slice(0, charIndex);
}

export default function Hero() {
  const role = useTypewriter(ROLES);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 xl:px-12 pt-28 pb-16 lg:py-24"
    >
      {/* Ambient Matrix Background toned down for crisp foreground contrast */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none" aria-hidden="true">
        <MatrixBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/45 to-background/70" />
      </div>

      <div className="relative z-10 max-w-7xl xl:max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* Left: Hero Profile */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Availability status badge */}
            <div
              className={cn(
                "inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-7",
                "bg-white/[0.05] border border-white/10 backdrop-blur-md",
                "shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-status" />
              <span className="text-xs sm:text-[13px] font-medium text-neutral-200 tracking-tight">
                Open for Work
              </span>
              <span aria-hidden="true" className="hidden sm:block h-3 w-px bg-white/15" />
              <span className="hidden sm:inline text-xs text-neutral-400">
                Internships · Part-time · Freelance
              </span>
            </div>

            {/* Name Heading — solid display type, amber terminal dot */}
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-[-0.03em] text-foreground leading-[1.02] mb-4">
              Thang Saoly<span className="text-primary">.</span>
            </h1>

            {/* Role — animated typewriter, starts fully readable */}
            <p
              aria-live="polite"
              className="text-xl sm:text-2xl lg:text-[26px] text-neutral-300 font-normal tracking-tight mb-6 flex items-center min-h-[2rem] lg:min-h-[2.25rem] whitespace-nowrap"
            >
              <span>{role || "\u200b"}</span>
              <span
                aria-hidden="true"
                className="inline-block w-0.5 h-6 bg-primary ml-1 align-middle animate-blink"
              />
            </p>

            {/* Concise, grounded pitch */}
            <p className="text-base sm:text-lg text-neutral-400 max-w-xl mb-9 leading-relaxed">
              Building production-ready web platforms and native Android apps — clean interfaces up front, reliable architecture underneath.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-start gap-3.5">
              <Button asChild className="group">
                <a href="#projects">
                  View Projects
                  <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Quick links */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide text-neutral-400">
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

          {/* Right: About Dossier (closed hairline 2x2 table + cursor spotlight) */}
          <motion.div
            id="about"
            initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 scroll-mt-28"
          >
            <SpotlightCard className="rounded-3xl border border-white/10 bg-neutral-950/75 backdrop-blur-md p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-primary/30">
              {/* Heading */}
              <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                  <span className="text-foreground">Engineer by craft.</span>{" "}
                  <span className="text-neutral-400 font-semibold">
                    Architecting systems, shipping products.
                  </span>
                </h2>
              </div>

              {/* Bio */}
              <div className="relative z-10 space-y-3.5 text-neutral-300 text-sm sm:text-[15px] leading-relaxed mb-7">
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

              {/* Closed hairline 2x2 Spec Grid — flush borders, zero gap */}
              <dl className="relative z-10 grid grid-cols-1 sm:grid-cols-2 border-y border-white/10">
                {ABOUT_HIGHLIGHTS.map(({ icon: Icon, label, value }, idx) => (
                  <div
                    key={label}
                    className={cn(
                      "flex items-start gap-3 py-4 border-b border-white/[0.08]",
                      idx % 2 === 0
                        ? "sm:pr-5 sm:border-r sm:border-white/[0.08]"
                        : "sm:pl-5",
                      idx >= 2 && "sm:border-b-0",
                      idx === ABOUT_HIGHLIGHTS.length - 1 && "border-b-0"
                    )}
                  >
                    <Icon size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs text-neutral-400 mb-0.5">{label}</dt>
                      <dd className="text-sm font-semibold text-foreground truncate">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              {/* Subtle location sign-off */}
              <div className="relative z-10 pt-4 flex items-center gap-1.5 text-xs text-neutral-400">
                <MapPin size={13} className="text-primary/80 shrink-0" aria-hidden="true" />
                <span>Based in Phnom Penh, Cambodia</span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — desktop only */}
      <a
        href="#skills"
        aria-label="Scroll to skills"
        className="hidden lg:flex absolute bottom-7 right-8 z-10 items-center gap-1.5 text-xs font-medium tracking-wide text-neutral-400 hover:text-primary transition-colors animate-scroll-cue"
      >
        <span>Scroll</span>
        <ArrowDown size={13} aria-hidden="true" />
      </a>
    </section>
  );
}
