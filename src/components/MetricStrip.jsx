import { useRef } from "react";
import { motion } from "framer-motion";
import { useCountUp } from "react-countup";
import { useInView } from "react-intersection-observer";
import { BarChart3, BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";
import SectionBackdrop from "./SectionBackdrop";

const metrics = [
  { value: 50, suffix: "+", label: "Batches Completed", icon: GraduationCap },
  { value: 500, suffix: "+", label: "Interns Mentored", icon: BriefcaseBusiness },
  { value: 100, suffix: "+", label: "Live Projects", icon: Code2 },
  { value: 5, suffix: "", label: "Core Tech Domains", icon: BarChart3 },
];

function AnimatedMetric({ value }) {
  const countRef = useRef(null);
  useCountUp({ ref: countRef, start: 0, end: value, duration: 1.8 });

  return <span ref={countRef}>0</span>;
}

export default function MetricStrip() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

  return (
    <section ref={ref} aria-label="Technical One milestones" className="site-section px-6 pb-12">
      <SectionBackdrop variant="cyan" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {metrics.map(({ value, suffix, label, icon: Icon }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass relative overflow-hidden rounded-2xl p-5 sm:p-7"
          >
            <Icon className="mb-4 text-cyan-300" size={20} />
            <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {inView ? <AnimatedMetric value={value} /> : "0"}{suffix}
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
