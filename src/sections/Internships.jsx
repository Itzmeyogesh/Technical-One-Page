import { useState } from "react";
import { ArrowRight, Award, Clock3, Laptop, Users } from "lucide-react";
import CurriculumDrawer from "../components/CurriculumDrawer";
import SectionBackdrop from "../components/SectionBackdrop";
import SpotlightCard from "../components/SpotlightCard";
import { tracksData } from "../data/tracksData";

export default function Internships({ onApplyTrack }) {
  const [activeTrack, setActiveTrack] = useState(null);

  return (
    <>
      <section id="internships" className="site-section overflow-hidden px-6 py-24 sm:py-32">
        <SectionBackdrop variant="cyan" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-14 text-center sm:mb-20">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Internship programs</span>
            <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Choose your <span className="gradient-text">technical track</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Learn by building, with structured mentorship, practical tools, and a capstone in every domain.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {tracksData.map((track, index) => {
              const Icon = track.icon;
              return (
                <SpotlightCard
                  key={track.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.08] text-cyan-200">
                      <Icon size={24} />
                    </span>
                    <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-3 py-1.5 text-[11px] font-medium text-emerald-200">
                      {track.cohort}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{track.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">{track.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {track.stack.map((tool) => (
                      <span key={tool} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-4 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> 4 weeks</span>
                    <span className="inline-flex items-center gap-1.5"><Laptop size={14} /> Remote / Hybrid</span>
                    <span className="inline-flex items-center gap-1.5"><Award size={14} /> Certificate</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTrack(track)}
                    className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-cyan-300 transition hover:gap-3 hover:text-cyan-200"
                  >
                    View Syllabus &amp; Roadmap <ArrowRight size={16} />
                  </button>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="mt-12 grid gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:grid-cols-3 sm:p-8">
            <div className="flex items-center gap-3 text-sm text-slate-300"><Users className="text-cyan-300" size={20} /> Weekly mentor guidance</div>
            <div className="flex items-center gap-3 text-sm text-slate-300"><Laptop className="text-indigo-300" size={20} /> Hands-on project work</div>
            <div className="flex items-center gap-3 text-sm text-slate-300"><Award className="text-cyan-300" size={20} /> Completion certificate</div>
          </div>
        </div>
      </section>
      <CurriculumDrawer
        track={activeTrack}
        onClose={() => setActiveTrack(null)}
        onApply={(trackTitle) => {
          setActiveTrack(null);
          onApplyTrack(trackTitle);
        }}
      />
    </>
  );
}
