import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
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
    story: "Where the foundation was poured — software engineering, web, and mobile, learned as much in editors as in lectures.",
    description: "Focus on software engineering, web development, and mobile development.",
  },
  {
    id: 2,
    type: "work",
    title: "Full Stack Developer",
    organization: "Freelance",
    period: "2026 — Present",
    story: "From raw SQL in the dark to smooth light on glass.",
    description: "Developing robust web applications using React, Node.js, and Java. Designing efficient database schemas and implementing secure authentication flows.",
  },
  {
    id: 3,
    type: "work",
    title: "Android Developer",
    organization: "Freelance",
    period: "2026 — Present",
    story: "Native Android, where every interaction gets the polish it deserves.",
    description: "Developing Android applications using Flutter or Kotlin and Jetpack Compose.",
  },
];

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredCertificates =
    activeFilter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.group === activeFilter);

  return (
    <Section
      id="experience"
      kicker="changelog"
      title="Experience & Education"
      subtitle="The commits that got me here — and the ones still in progress."
      className="max-w-7xl xl:max-w-[1360px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-12 items-start">
        {/* Left column: Experience & Education Timeline */}
        <div className="lg:col-span-5 xl:col-span-5">
          <Reveal className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary mb-1.5">
                journey
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Timeline
              </h3>
            </div>
            <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-neutral-400 border border-white/10">
              {String(EXPERIENCE_DATA.length).padStart(2, "0")}
            </span>
          </Reveal>

          <div className="relative">
            {/* Timeline spine */}
            <div
              aria-hidden="true"
              className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-primary/60 via-white/10 to-transparent"
            />

            {EXPERIENCE_DATA.map((item, i) => {
              const isWork = item.type === "work";

              return (
                <Reveal
                  key={item.id}
                  delay={i * 0.08}
                  className="relative pl-9 sm:pl-11 pb-7 last:pb-0"
                >
                  {/* Node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-3 top-7 -translate-x-1/2 w-3 h-3 rounded-full",
                      "bg-primary ring-4 ring-primary/15",
                      "shadow-[0_0_14px_rgba(251,191,36,0.55)]"
                    )}
                  />

                  <div
                    className={cn(
                      "group relative flex flex-col p-5 sm:p-6 rounded-2xl border transition-all duration-300",
                      "bg-neutral-900/60 border-white/5 backdrop-blur-sm",
                      "hover:border-primary/40 hover:bg-neutral-900/90 hover:shadow-xl hover:shadow-primary/5"
                    )}
                  >
                    {/* Header: Category Badge + Period Tag */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-neutral-300">
                        {isWork ? (
                          <>
                            <Briefcase size={13} className="text-primary" />
                            <span>Experience</span>
                          </>
                        ) : (
                          <>
                            <GraduationCap size={13} className="text-primary" />
                            <span>Education</span>
                          </>
                        )}
                      </span>

                      <span className="font-mono text-xs tracking-wide px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                        {item.period}
                      </span>
                    </div>

                    {/* Role / Degree Title */}
                    <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                      {item.title}
                    </h4>

                    {/* Organization */}
                    <p className="text-sm font-medium text-neutral-400 mb-3.5">
                      {item.organization}
                    </p>

                    {/* Narrative line */}
                    <p className="text-sm text-neutral-300 leading-relaxed mb-2.5">
                      {item.story}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Right column: Certificates & Achievements */}
        <div className="lg:col-span-7 xl:col-span-7 lg:sticky lg:top-28 pt-10 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-10 xl:pl-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary mb-1.5">
                verified credentials
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight flex items-center gap-2.5">
                <span>Certificates &amp; Achievements</span>
                <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {String(filteredCertificates.length).padStart(2, "0")}
                </span>
              </h3>
            </div>

            <a
              href={CERTIFICATES_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-neutral-400 hover:text-primary transition-colors"
            >
              All on Drive
              <ArrowUpRight size={14} />
            </a>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal delay={0.05} className="mb-6">
            <div
              role="group"
              aria-label="Filter certificates by category"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-neutral-900/70 border border-white/10 backdrop-blur-sm"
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
                      "relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors duration-200 cursor-pointer",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
                      isActive
                        ? "text-black"
                        : "text-neutral-400 hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        className="absolute inset-0 rounded-xl bg-primary"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{filter}</span>
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          isActive ? "text-black/70" : "text-neutral-500"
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

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert) => {
                const CategoryIcon = CATEGORY_ICONS[cert.category] ?? Award;

                return (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${cert.title} certificate PDF on Google Drive`}
                      className={cn(
                        "group flex h-full flex-col p-5 rounded-2xl border transition-all duration-300",
                        "bg-neutral-900/60 border-white/5 backdrop-blur-sm",
                        "hover:border-primary/40 hover:bg-neutral-900/90 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                      )}
                    >
                      {/* Top meta: Category + Date */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-medium text-neutral-300">
                          <CategoryIcon size={12} className="text-primary" />
                          <span>{cert.category}</span>
                        </span>

                        <span className="font-mono text-[11px] tracking-wide px-2 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                          {cert.date}
                        </span>
                      </div>

                      {/* Title & Issuer */}
                      <h4 className="text-[15px] sm:text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-medium text-neutral-400 mb-2.5">
                        {cert.issuer}
                      </p>

                      {/* Summary */}
                      <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                        {cert.summary}
                      </p>

                      {/* Action footer */}
                      <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                        <span className="font-mono uppercase tracking-[0.15em] text-neutral-400 group-hover:text-primary transition-colors">
                          View Certificate
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="text-neutral-500 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </div>
                    </a>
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
