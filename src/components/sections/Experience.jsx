import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { SpotlightCard } from "../ui/SpotlightCard";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Trophy,
} from "lucide-react";
import { cn } from "../../lib/utils";
import {
  CERTIFICATES,
  CERTIFICATE_FILTERS,
  CERTIFICATES_FOLDER_URL,
} from "../../data/certificates";

const CATEGORY_ICONS = {
  Scholarship: GraduationCap,
  Award: Trophy,
  Recognition: Sparkles,
  Leadership: Award,
  Internship: Briefcase,
  Volunteering: HeartHandshake,
};

const EXPERIENCE_DATA = [
  {
    id: 1,
    type: "education",
    title: "Bachelor of Computer Science",
    organization: "Cambodia Academy of Digital Technology",
    period: "2024 — Present",
    story:
      "Where the foundation was poured — software engineering, web, and mobile, learned as much in editors as in lectures.",
    description:
      "Focus on software engineering, web development, and mobile development.",
  },
  {
    id: 2,
    type: "work",
    title: "Full Stack Developer",
    organization: "Freelance",
    period: "2026 — Present",
    story: "From raw SQL in the dark to smooth light on glass.",
    description:
      "Developing robust web applications using React, Node.js, and Java. Designing efficient database schemas and implementing secure authentication flows.",
  },
  {
    id: 3,
    type: "work",
    title: "Android Developer",
    organization: "Freelance",
    period: "2026 — Present",
    story: "Native Android, where every interaction gets the polish it deserves.",
    description:
      "Developing Android applications using Flutter or Kotlin and Jetpack Compose.",
  },
];

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState("All");
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredCertificates =
    activeFilter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.group === activeFilter);

  return (
    <Section
      id="experience"
      title="Experience & Education"
      subtitle="The work, training, and verified credentials behind my engineering track."
      className="max-w-7xl xl:max-w-[1360px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-12 items-start">
        {/* Left column (6/12): Experience & Education Timeline */}
        <div className="lg:col-span-6">
          <Reveal className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl font-bold text-foreground tracking-tight">
              Timeline
            </h3>
            <span className="font-mono tabular-nums text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-neutral-300 border border-white/10">
              {String(EXPERIENCE_DATA.length).padStart(2, "0")}
            </span>
          </Reveal>

          <div ref={timelineRef} className="relative">
            {/* Static subtle track */}
            <div
              aria-hidden="true"
              className="absolute left-3 top-3 bottom-3 w-px bg-white/10"
            />
            {/* Scroll-driven amber spine fill */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : spineScaleY }}
              className="absolute left-3 top-3 bottom-3 w-px origin-top bg-gradient-to-b from-primary via-primary/80 to-primary/20"
            />

            {EXPERIENCE_DATA.map((item, i) => {
              const isWork = item.type === "work";

              return (
                <Reveal
                  key={item.id}
                  delay={i * 0.08}
                  className="relative pl-9 sm:pl-11 pb-7 last:pb-0"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-7 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"
                  />

                  <SpotlightCard
                    className={cn(
                      "group flex flex-col p-6 rounded-2xl border transition-all duration-300",
                      "bg-neutral-900/70 border-white/10",
                      "hover:border-primary/45 hover:bg-neutral-900 hover:-translate-y-0.5"
                    )}
                  >
                    {/* Header: Category Badge + Period Tag */}
                    <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-neutral-200">
                        {isWork ? (
                          <>
                            <Briefcase size={13} className="text-primary" aria-hidden="true" />
                            <span>Experience</span>
                          </>
                        ) : (
                          <>
                            <GraduationCap size={13} className="text-primary" aria-hidden="true" />
                            <span>Education</span>
                          </>
                        )}
                      </span>

                      <span className="font-mono tabular-nums text-xs tracking-wide px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                        {item.period}
                      </span>
                    </div>

                    {/* Role / Degree Title */}
                    <h4 className="relative z-10 text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                      {item.title}
                    </h4>

                    {/* Organization */}
                    <p className="relative z-10 text-sm font-medium text-neutral-400 mb-3.5">
                      {item.organization}
                    </p>

                    {/* Narrative line */}
                    <p className="relative z-10 text-sm sm:text-[15px] text-neutral-300 leading-relaxed mb-2.5">
                      {item.story}
                    </p>

                    {/* Description */}
                    <p className="relative z-10 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Right column (6/12): Certificates & Achievements */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 pt-10 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-10 xl:pl-12">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h3 className="text-2xl font-bold text-foreground tracking-tight flex items-center gap-2.5">
              <span>Certificates &amp; Achievements</span>
              <span className="font-mono tabular-nums text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-neutral-300 border border-white/10">
                {String(filteredCertificates.length).padStart(2, "0")}
              </span>
            </h3>

            <a
              href={CERTIFICATES_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-400 hover:text-primary transition-colors"
            >
              All on Drive
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal delay={0.05} className="mb-6">
            <div
              role="group"
              aria-label="Filter certificates by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-neutral-900/80 border border-white/10"
            >
              {CERTIFICATE_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                const count =
                  filter === "All"
                    ? CERTIFICATES.length
                    : CERTIFICATES.filter((c) => c.group === filter).length;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={cn(
                      "relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
                      isActive
                        ? "text-neutral-950"
                        : "text-neutral-400 hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        className="absolute inset-0 rounded-lg bg-primary"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{filter}</span>
                      <span
                        className={cn(
                          "font-mono tabular-nums text-[10px]",
                          isActive ? "text-neutral-950/70" : "text-neutral-400"
                        )}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert) => {
                const CategoryIcon = CATEGORY_ICONS[cert.category] ?? Award;

                return (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <SpotlightCard
                      as="a"
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${cert.title} certificate PDF on Google Drive`}
                      className={cn(
                        "group flex h-full flex-col p-5 rounded-2xl border transition-all duration-300",
                        "bg-neutral-900/45 border-white/[0.08]",
                        "hover:border-primary/40 hover:bg-neutral-900/90 hover:-translate-y-0.5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                      )}
                    >
                      {/* Top meta: Category + Date */}
                      <div className="relative z-10 flex items-center justify-between gap-2 mb-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300">
                          <CategoryIcon size={13} className="text-primary" aria-hidden="true" />
                          <span>{cert.category}</span>
                        </span>

                        <span className="font-mono tabular-nums text-[11px] text-neutral-400 shrink-0">
                          {cert.date}
                        </span>
                      </div>

                      {/* Title & Issuer */}
                      <h4 className="relative z-10 text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1">
                        {cert.title}
                      </h4>
                      <p className="relative z-10 text-xs font-medium text-neutral-400 mb-2.5">
                        {cert.issuer}
                      </p>

                      {/* Summary */}
                      <p className="relative z-10 text-xs text-neutral-400/90 leading-relaxed mb-4">
                        {cert.summary}
                      </p>

                      {/* Action footer */}
                      <div className="relative z-10 mt-auto pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium">
                        <span className="text-neutral-300 group-hover:text-primary transition-colors">
                          View certificate
                        </span>
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="text-neutral-400 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
