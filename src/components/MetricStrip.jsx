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
    <section ref={ref} aria-label="Technical One milestones" className="site-section px-6 pb-16 sm:pb-20">
      <SectionBackdrop variant="cyan" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-3 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/45 p-3 shadow-[0_30px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl md:grid-cols-4 md:gap-0 md:p-4">
        {metrics.map(({ value, suffix, label, icon: Icon }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className={`relative overflow-hidden rounded-2xl p-5 sm:p-7 ${index < metrics.length - 1 ? "md:border-r md:border-white/[0.08]" : ""}`}
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/10 bg-cyan-300/[0.07] text-cyan-200">
              <Icon size={19} aria-hidden="true" />
            </span>
            <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {inView ? <AnimatedMetric value={value} /> : "0"}{suffix}
            </p>
            <p className="mt-2 text-xs font-medium leading-5 text-slate-400 sm:text-sm">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
