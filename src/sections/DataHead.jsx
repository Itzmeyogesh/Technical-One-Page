import {
  Award,
  Briefcase,
  Building2,
  Mail,
  Rocket,
  Users,
} from "lucide-react";
import SectionBackdrop from "../components/SectionBackdrop";

const responsibilities = [
  {
    icon: Rocket,
    title: "Strategic vision",
    detail: "Define long-term growth priorities.",
  },
  {
    icon: Building2,
    title: "Partnerships",
    detail: "Build relationships with organizations.",
  },
  {
    icon: Users,
    title: "Team culture",
    detail: "Strengthen collaboration and community.",
  },
  {
    icon: Briefcase,
    title: "Operations",
    detail: "Guide business development and planning.",
  },
  {
    icon: Award,
    title: "Innovation",
    detail: "Support sustainable, responsible growth.",
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="site-section overflow-hidden px-6 py-24 sm:py-32"
    >
      <SectionBackdrop variant="indigo" />

      <div className="site-section__content mx-auto max-w-7xl">
        <div className="mb-14 text-center sm:mb-20">
          <span className="section-tag">The people behind the mission</span>
          <h2 className="section-title">
            Meet our <span className="gradient-text">leadership</span>
          </h2>
          <p className="section-description">
            The people and purpose guiding Technical One&apos;s learning community.
          </p>
        </div>

        <article className="glass mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[26rem] overflow-hidden">
            <img
              src="/Juhi.jpeg"
              alt="Juhi Yadav, Co-Founder of Technical One"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/15 to-transparent md:bg-gradient-to-r md:from-transparent md:via-slate-950/10 md:to-slate-950/30" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:bottom-0 md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1.5 text-xs font-semibold text-cyan-100 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Leadership
              </span>
              <h3 className="mt-4 text-3xl font-bold text-white">Juhi Yadav</h3>
              <p className="mt-1 text-cyan-200">Co-Founder</p>
              <p className="mt-2 text-sm text-slate-300">Joined January 2025</p>
            </div>
          </div>

          <div className="p-6 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Professional overview
                </p>
                <h4 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Building opportunity through technology
                </h4>
              </div>
              <a
                href="mailto:cofounder@technical-one.com"
                aria-label="Email Juhi Yadav"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-200 transition hover:border-cyan-200/40 hover:bg-cyan-300/10"
              >
                <Mail size={18} />
              </a>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Juhi Yadav joined Technical One in January 2025 as Co-Founder. She
              contributes to strategic planning, business development,
              organizational growth, client relationships, and operational
              excellence while helping drive innovation across the company.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h5 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">
                Areas of focus
              </h5>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {responsibilities.map(({ icon: Icon, title, detail }) => (
                  <li
                    key={title}
                    className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-slate-400">
                        {detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
