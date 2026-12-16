import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  Database,
  Layers3,
  X,
} from "lucide-react";
import SectionBackdrop from "../components/SectionBackdrop";
import SpotlightCard from "../components/SpotlightCard";

const projects = [
  {
    title: "ChronosAI",
    category: "Flagship R&D · Time safety",
    icon: Clock3,
    description:
      "An autonomous code-remediation and time-dilation sandbox concept for finding and addressing Year 2038 32-bit time_t overflow risks.",
    technologies: ["C / C++", "Java", "Python", "SQL"],
    architecture: [
      ["01 · Ingest", "Load source files or a repository snapshot into an isolated analysis workspace."],
      ["02 · Detect", "Identify time-related types, boundary assumptions, and potentially unsafe conversions."],
      ["03 · Remediate", "Propose reviewable, language-aware fixes and explain each suggested change."],
      ["04 · Validate", "Exercise time-boundary scenarios in a sandbox and report findings for human review."],
    ],
    note: "Illustrative product architecture; automated changes should always be reviewed and tested by an engineer.",
  },
  {
    title: "Executive Analytics Dashboard",
    category: "Capstone · Data analytics",
    icon: Database,
    description:
      "A business reporting experience that turns modeled data into accessible, interactive leadership insights.",
    technologies: ["Power BI", "DAX", "Power Query", "SQL"],
    architecture: [
      ["01 · Connect", "Ingest and document the source tables and data assumptions."],
      ["02 · Model", "Build relationships and reusable measures around clear business definitions."],
      ["03 · Explore", "Present interactive trends, comparisons, and drill-through views."],
      ["04 · Communicate", "Pair dashboard findings with a concise, evidence-based insight summary."],
    ],
    note: "Representative capstone brief; project datasets and deliverables vary by cohort.",
  },
  {
    title: "Quality Engineering Workbench",
    category: "Capstone · QA automation",
    icon: Layers3,
    description:
      "An end-to-end testing workbench combining browser coverage, API checks, and actionable CI reporting.",
    technologies: ["Playwright", "Rest Assured", "Cucumber", "Jenkins"],
    architecture: [
      ["01 · Specify", "Translate user journeys and API requirements into clear acceptance criteria."],
      ["02 · Automate", "Create maintainable browser and service-level tests with reusable fixtures."],
      ["03 · Integrate", "Run stable checks through a continuous integration pipeline."],
      ["04 · Report", "Surface failures with enough context to support triage and regression prevention."],
    ],
    note: "Representative capstone brief; no third-party client affiliation is implied.",
  },
  {
    title: "Full-Stack Learning Portal",
    category: "Capstone · Application engineering",
    icon: Code2,
    description:
      "A responsive application concept with a React interface, Java service layer, and structured relational data.",
    technologies: ["React", "Spring Boot", "REST APIs", "MySQL"],
    architecture: [
      ["01 · Interface", "Compose responsive, accessible learning and progress screens."],
      ["02 · Service", "Expose clear REST endpoints with validation and predictable errors."],
      ["03 · Persistence", "Model core records and queries in a relational database."],
      ["04 · Deliver", "Document the architecture and prepare a reviewable project release."],
    ],
    note: "Representative capstone brief; scope is adapted to the cohort and learner team.",
  },
];

const projectVisuals = [
  "from-cyan-400/20 via-blue-500/10 to-violet-500/20",
  "from-emerald-300/20 via-teal-500/10 to-cyan-500/20",
  "from-amber-300/20 via-orange-500/10 to-rose-500/20",
  "from-indigo-400/25 via-violet-500/10 to-fuchsia-500/20",
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  return (
    <>
      <section id="projects" className="site-section overflow-hidden px-6 py-24 sm:py-32">
        <SectionBackdrop variant="blue" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-14 text-center sm:mb-20">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Applied learning &amp; research</span>
            <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Flagship R&amp;D &amp; <span className="gradient-text">Capstone Builds</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Explore research directions and representative projects designed to move from technical ideas to demonstrable outcomes.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <SpotlightCard
                  as="button"
                  type="button"
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveProject(project)}
                  className="group rounded-3xl p-6 text-left sm:p-8"
                >
                  <div className={`relative mb-7 flex h-36 items-end justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-5 ${projectVisuals[index % projectVisuals.length]}`}>
                    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:28px_28px] opacity-35" />
                    <div aria-hidden="true" className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10 bg-white/[0.04] shadow-[0_0_80px_rgba(255,255,255,0.08)]" />
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/40 text-white shadow-lg backdrop-blur-md">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    <span className="relative z-10 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
                      Project showcase
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.08] text-cyan-200">
                      <Icon size={24} />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 max-w-xl leading-7 text-slate-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300">
                        {technology}
                      </span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 group-hover:gap-3">
                    Explore architecture <ArrowUpRight size={16} />
                  </span>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveProject(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="my-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0b1220] p-6 shadow-2xl sm:p-9"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">{activeProject.category}</p>
                  <h3 id="project-dialog-title" className="mt-2 text-3xl font-bold text-white">{activeProject.title}</h3>
                </div>
                <button type="button" onClick={() => setActiveProject(null)} aria-label="Close project details" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <p className="mt-5 leading-7 text-slate-300">{activeProject.description}</p>
              <div className="mt-7 space-y-3">
                {activeProject.architecture.map(([stage, detail]) => (
                  <div key={stage} className="flex gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                    <Check size={18} className="mt-0.5 shrink-0 text-cyan-300" />
                    <div>
                      <p className="font-semibold text-white">{stage}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-l-2 border-amber-300/50 pl-3 text-xs leading-5 text-slate-400">{activeProject.note}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
