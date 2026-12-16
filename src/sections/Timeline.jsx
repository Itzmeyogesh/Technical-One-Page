import { motion } from "framer-motion";
import {
  UserPlus,
  FileText,
  Laptop,
  Award,
} from "lucide-react";
import SectionBackdrop from "../components/SectionBackdrop";

export default function Timeline() {
  const steps = [
    {
      icon: <UserPlus size={30} />,
      title: "Apply",
      description:
        "Submit your internship application through our website.",
    },
    {
      icon: <FileText size={30} />,
      title: "Selection",
      description:
        "Our team reviews your profile and confirms eligibility.",
    },
    {
      icon: <Laptop size={30} />,
      title: "Training & Projects",
      description:
        "Work on real projects under mentor guidance and weekly reviews.",
    },
    {
      icon: <Award size={30} />,
      title: "Certificate",
      description:
        "Receive internship certificate, project experience and career support.",
    },
  ];

  return (
    <section id="timeline" className="site-section overflow-hidden px-6 py-24 sm:py-32">
      <SectionBackdrop variant="violet" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 text-center sm:mb-20">
          <span className="section-tag">Your journey</span>
          <h2 className="section-title">From application to <span className="gradient-text">achievement</span></h2>
          <p className="section-description">
            A clear, guided path from choosing your track to showcasing what you have built.
          </p>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-cyan-300/10 via-cyan-300/35 to-indigo-300/10 lg:block" />
          <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                className="glass group relative rounded-3xl p-6 transition-colors duration-300 hover:border-cyan-200/25 sm:p-7"
              >
                <div className="relative z-10 mb-7 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-200/15 bg-gradient-to-br from-cyan-300/15 to-indigo-400/10 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.1)]">
                    {step.icon}
                  </span>
                  <span className="font-mono text-sm font-bold tracking-widest text-slate-500">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_35px_rgba(34,211,238,0.16)] transition hover:-translate-y-0.5 hover:bg-cyan-200"
          >
            Start your journey <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}