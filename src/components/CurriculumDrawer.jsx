import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock3, X } from "lucide-react";

export default function CurriculumDrawer({ track, onClose, onApply }) {
  useEffect(() => {
    if (!track) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [track, onClose]);

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          className="fixed inset-0 z-[80] flex justify-end bg-slate-950/75 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="curriculum-title"
            className="h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#0b1220] p-6 shadow-2xl sm:p-10"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  <BookOpen size={16} /> Track roadmap
                </p>
                <h2 id="curriculum-title" className="text-3xl font-bold text-white sm:text-4xl">
                  {track.title}
                </h2>
                <p className="mt-4 leading-7 text-slate-300">{track.description}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close syllabus"
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm text-emerald-300">
                {track.cohort}
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <Clock3 size={15} /> 4-week guided curriculum
              </span>
            </div>

            <div className="mt-9">
              <h3 className="mb-4 text-lg font-semibold text-white">Curriculum overview</h3>
              <ol className="space-y-3">
                {track.modules.map(([week, description], index) => (
                  <li key={week} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-bold text-cyan-300">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-white">{week}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <h3 className="mb-3 text-lg font-semibold text-white">Tools mastered</h3>
              <div className="flex flex-wrap gap-2">
                {track.stack.map((tool) => (
                  <span key={tool} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-cyan-200">Capstone deliverable</p>
              <p className="mt-2 leading-7 text-slate-300">{track.capstone}</p>
            </div>

            <button
              type="button"
              onClick={() => onApply(track.title)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-4 font-bold text-slate-950 transition hover:brightness-110"
            >
              Apply for This Track <ArrowRight size={18} />
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              Application includes a link to your resume or portfolio; no file upload is required.
            </p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
