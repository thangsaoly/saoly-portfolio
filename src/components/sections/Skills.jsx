import { motion, useReducedMotion } from "framer-motion";
import { Layout, Server, Smartphone, Terminal } from "lucide-react";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { cn } from "../../lib/utils";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiFramer,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiSequelize,
  SiAndroid,
  SiKotlin,
  SiJetpackcompose,
  SiFlutter,
  SiDart,
  SiPython,
  SiDocker,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman,
  SiLinux,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TbApi, TbPuzzle } from "react-icons/tb";
import { LuLayers } from "react-icons/lu";

const SKILL_CATEGORIES = [
  {
    title: "Frontend & Browser",
    icon: Layout,
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5 / CSS3", icon: SiHtml5, color: "#E34F26" },
      { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
      { name: "WXT Extensions", icon: TbPuzzle, color: "#F59E0B" },
    ],
  },
  {
    title: "Backend & Database",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#EEEEEE" },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "SQLite", icon: SiSqlite, color: "#29B5E8" },
      { name: "Sequelize", icon: SiSequelize, color: "#52B0E7" },
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
      { name: "Jetpack Compose", icon: SiJetpackcompose, color: "#4285F4" },
      { name: "Android", icon: SiAndroid, color: "#3DDC84" },
      { name: "Flutter", icon: SiFlutter, color: "#02569B" },
      { name: "Dart", icon: SiDart, color: "#0175C2" },
      { name: "MVVM", icon: LuLayers, color: "#A855F7" },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Terminal,
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Swagger", icon: TbApi, color: "#10B981" },
    ],
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.08 },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="The frameworks, languages, and development tools I build with daily."
      className="max-w-7xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-16 gap-y-12">
        {SKILL_CATEGORIES.map((category, idx) => {
          const CategoryIcon = category.icon || Layout;

          return (
            <Reveal
              key={category.title}
              delay={idx * 0.06}
              className="border-t border-white/10 pt-6"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <CategoryIcon size={18} className="text-primary shrink-0" aria-hidden="true" />
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono tabular-nums text-xs text-neutral-400">
                  {String(category.skills.length).padStart(2, "0")}
                </span>
              </div>

              <motion.ul
                variants={reduce ? undefined : listVariants}
                initial={reduce ? false : "hidden"}
                whileInView={reduce ? undefined : "visible"}
                viewport={{ once: true, amount: "some" }}
                className="flex flex-wrap gap-2.5"
              >
                {category.skills.map((skill) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.li
                      key={skill.name}
                      variants={reduce ? undefined : chipVariants}
                      whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className={cn(
                        "group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors duration-200 cursor-default",
                        "bg-neutral-900/70 border-white/[0.08] text-neutral-200",
                        "hover:border-primary/45 hover:bg-neutral-900 hover:text-white"
                      )}
                    >
                      <IconComponent
                        size={15}
                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ color: skill.color }}
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
