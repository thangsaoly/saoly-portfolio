import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "../../lib/utils";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import { SpotlightCard } from "../ui/SpotlightCard";
import { PROJECTS } from "../../data/projects";

// Local Github icon definition
function Github({ size = 20, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const slugify = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const settleTransition = { duration: 0.6, ease: [0.16, 1, 0.3, 1] };

// Terminal-blueprint placeholder until a real screenshot exists
function MediaTile({ project }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-neutral-950",
        "bg-[linear-gradient(rgba(251,191,36,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.05)_1px,transparent_1px)] bg-[size:26px_26px]"
      )}
    >
      <span className="font-mono text-xs text-neutral-400 select-none truncate max-w-[85%] px-2">
        &gt; ~/projects/{slugify(project.title)}
      </span>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-900 to-transparent" />
    </div>
  );
}

function ProjectMedia({ project }) {
  return project.image ? (
    <img
      src={project.image}
      alt={`${project.title} showcase`}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  ) : (
    <MediaTile project={project} />
  );
}

function TechChips({ tech, limit }) {
  const shown = limit ? tech.slice(0, limit) : tech;
  const rest = limit ? tech.length - shown.length : 0;
  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((t) => (
        <span
          key={t}
          className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/[0.07] text-neutral-200"
        >
          {t}
        </span>
      ))}
      {rest > 0 && (
        <span className="px-2.5 py-1 font-mono tabular-nums text-xs font-medium rounded-lg text-neutral-400">
          +{rest}
        </span>
      )}
    </div>
  );
}

function SourceLinks({ project, className }) {
  return (
    <div className={cn("flex gap-2.5", className)} onClick={(e) => e.stopPropagation()}>
      {project.private ? (
        <span
          title="Private Repository — source code is not publicly available"
          className="p-2 rounded-full border border-neutral-700 bg-white/5 text-neutral-400 cursor-not-allowed flex items-center gap-1.5"
        >
          <Github size={17} />
          <span className="text-xs font-medium pr-1">Private</span>
        </span>
      ) : (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code`}
          className="p-2 rounded-full bg-white/[0.06] hover:bg-white/15 text-neutral-200 hover:text-white transition-colors"
        >
          <Github size={17} />
        </a>
      )}
      {project.live && project.live !== "#" && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site`}
          className="p-2 rounded-full bg-white/[0.06] hover:bg-white/15 text-neutral-200 hover:text-white transition-colors"
        >
          <ExternalLink size={17} />
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project, delay = 0, onOpen }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...settleTransition, delay }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="h-full"
    >
      <SpotlightCard
        as="article"
        onClick={() => onOpen(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(project);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Inspect ${project.title} project details`}
        className={cn(
          "group flex h-full flex-col rounded-3xl cursor-pointer border",
          "bg-neutral-900/90 border-white/10 hover:border-primary/45 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition-colors duration-300"
        )}
      >
        {/* Uncropped 16:9 widescreen showcase */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950 border-b border-white/[0.06]">
          <ProjectMedia project={project} />
        </div>

        {/* Copy */}
        <div className="relative z-10 flex flex-1 flex-col p-7 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <p className="text-xs font-medium text-neutral-400">
              {project.category}
            </p>
            <span className="text-[11px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary">
              Featured
            </span>
          </div>
          <h3 className="text-2xl sm:text-[26px] font-bold text-foreground group-hover:text-primary transition-colors mb-3">
            {project.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-neutral-300 leading-relaxed mb-6 line-clamp-2">
            {project.description}
          </p>

          <div className="mb-6">
            <TechChips tech={project.tech} limit={6} />
          </div>

          <div className="mt-auto pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-primary inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
              View project <ArrowRight size={15} aria-hidden="true" />
            </span>
            <SourceLinks project={project} />
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function CompactCard({ project, delay, onOpen }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22, filter: "blur(8px)" }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...settleTransition, delay }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="h-full"
    >
      <SpotlightCard
        as="article"
        onClick={() => onOpen(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(project);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Inspect ${project.title} project details`}
        className={cn(
          "group flex h-full flex-col rounded-3xl cursor-pointer border",
          "bg-neutral-900/80 border-white/10 hover:border-primary/45 shadow-[0_14px_32px_-20px_rgba(0,0,0,0.8)] transition-colors duration-300"
        )}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-neutral-950">
          <ProjectMedia project={project} />
        </div>

        <div className="relative z-10 flex flex-1 flex-col p-6">
          <p className="text-xs font-medium text-neutral-400 mb-1.5">
            {project.category}
          </p>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2.5">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-300/90 leading-relaxed line-clamp-2 mb-5">
            {project.description}
          </p>

          <div className="mt-auto">
            <TechChips tech={project.tech} limit={4} />
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06]">
              <span className="text-xs font-medium text-neutral-300 group-hover:text-primary inline-flex items-center gap-1.5 transition-colors">
                Details <ArrowRight size={13} aria-hidden="true" />
              </span>
              <SourceLinks project={project} />
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function ModalHeader({ project }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <div>
        <Dialog.Title className="text-[26px] sm:text-3xl font-bold tracking-tight">
          {project?.title}
        </Dialog.Title>
        {project?.category && (
          <p className="text-xs font-medium text-neutral-400 mt-1.5">
            {project.category}
          </p>
        )}
      </div>
      <Dialog.Close asChild>
        <button
          className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={18} />
        </button>
      </Dialog.Close>
    </div>
  );
}

function ModalBody({ project }) {
  return (
    <>
      <Dialog.Description className="text-neutral-300 text-base sm:text-[17px] leading-7">
        {project?.longDescription}
      </Dialog.Description>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
          Stack
        </h4>
        <div className="flex flex-wrap gap-2">
          {project?.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-xs font-medium rounded-lg bg-white/10 text-neutral-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-2">
        {project?.private ? (
          <span className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-neutral-700 text-neutral-400 cursor-not-allowed select-none">
            Private Repository
          </span>
        ) : project?.githubFrontend ? (
          <>
            <Button asChild variant="outline" className="flex-1">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github size={17} />
                Backend
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <a href={project.githubFrontend} target="_blank" rel="noopener noreferrer">
                <Github size={17} />
                Frontend
              </a>
            </Button>
          </>
        ) : (
          <Button asChild variant="outline" className="flex-1">
            <a href={project?.github} target="_blank" rel="noopener noreferrer">
              <Github size={17} />
              Source Code
            </a>
          </Button>
        )}
        {project?.live && project.live !== "#" && (
          <Button asChild className="flex-1">
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={17} />
              Live Preview
            </a>
          </Button>
        )}
      </div>
    </>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);
  const open = (project) => setSelectedProject(project);

  return (
    <Section
      id="projects"
      title="Things I've Built"
      subtitle="Full-stack web platforms and native Android apps shipped from schema to interface."
      className="max-w-7xl xl:max-w-[1440px] px-4 sm:px-6 lg:px-8"
    >
      <Dialog.Root open={!!selectedProject} onOpenChange={(o) => !o && setSelectedProject(null)}>
        {/* Featured tier */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
            {featured.map((project, idx) => (
              <FeaturedCard key={project.title} project={project} delay={idx * 0.08} onOpen={open} />
            ))}
          </div>
        )}

        {/* Everything else */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {rest.map((project, idx) => (
            <CompactCard
              key={project.title}
              project={project}
              delay={Math.min(idx * 0.05, 0.15)}
              onOpen={open}
            />
          ))}
        </div>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[70]" />
          <Dialog.Content
            data-lenis-prevent
            className={cn(
              "fixed left-[50%] top-[50%] z-[70] w-[calc(100%-32px)] max-w-6xl translate-x-[-50%] translate-y-[-50%] border shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] rounded-3xl focus:outline-none",
              "bg-neutral-950 border-white/10 text-foreground max-h-[calc(100vh-40px)] overflow-y-auto landscape:max-lg:overflow-hidden overscroll-contain"
            )}
          >
            {selectedProject?.poster ? (
              <div className="grid lg:grid-cols-[minmax(0,500px)_1fr] landscape:max-lg:grid-cols-[260px_1fr] landscape:max-lg:max-h-[calc(100vh-40px)]">
                <img
                  src={selectedProject.poster}
                  alt={`${selectedProject.title} poster`}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "w-full object-cover object-top border-white/10",
                    "max-h-[40vh] rounded-t-3xl border-b",
                    "landscape:max-lg:max-h-[calc(100vh-40px)] landscape:max-lg:h-full landscape:max-lg:rounded-t-none landscape:max-lg:rounded-l-3xl landscape:max-lg:border-b-0 landscape:max-lg:border-r",
                    "lg:max-h-none lg:h-full lg:rounded-t-none lg:rounded-l-3xl lg:border-b-0 lg:border-r"
                  )}
                />
                <div
                  data-lenis-prevent
                  className="flex flex-col gap-6 p-6 sm:p-10 landscape:max-lg:p-5 landscape:max-lg:gap-3.5 landscape:max-lg:max-h-[calc(100vh-40px)] landscape:max-lg:overflow-y-auto overscroll-contain"
                >
                  <ModalHeader project={selectedProject} />
                  <ModalBody project={selectedProject} />
                </div>
              </div>
            ) : (
              <div className="grid gap-6 p-6 sm:p-8">
                <ModalHeader project={selectedProject} />
                {selectedProject?.image && (
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} showcase`}
                    loading="lazy"
                    decoding="async"
                    className="rounded-2xl border border-white/10 w-full object-cover"
                  />
                )}
                <ModalBody project={selectedProject} />
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  );
}
