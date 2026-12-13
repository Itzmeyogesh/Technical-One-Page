import { motion } from "framer-motion";
import { Building2, Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionBackdrop from "../components/SectionBackdrop";

export default function Clients() {
  // Row 1: Client Organizations & Project Collaborations
  const clients = [
    { name: "Tech Jose", sector: "AI & Enterprise Solutions" },
    { name: "Clogic Softech", sector: "Software Engineering" },
    { name: "Amdocs", sector: "Telecom & Cloud Software" },
    { name: "HCL", sector: "IT Consulting & Services" },
    { name: "Barclays", sector: "Banking & FinTech" },
    { name: "Capgemini", sector: "Cloud & Digital Transformation" },
    { name: "Tech Mahindra", sector: "Enterprise Technology" },
    { name: "IBM", sector: "Hybrid Cloud & Enterprise AI" },
    { name: "Zendesk", sector: "Customer Experience & SaaS" },
  ];

  // Row 2: Hiring Network & Ecosystem Companies
  const ecosystemPartners = [
    { name: "Microsoft", sector: "Cloud, AI & Enterprise Software" },
    { name: "Meta", sector: "Social Platforms & AI Research" },
    { name: "Deloitte", sector: "Consulting & Digital Advisory" },
    { name: "Cognizant", sector: "Global IT Services" },
    { name: "Amazon", sector: "Cloud & E-Commerce" },
    { name: "Red Hat", sector: "Enterprise Open Source & Cloud" },
    { name: "Siemens", sector: "Industrial & Digital Tech" },
    { name: "Atidiv", sector: "Data & Analytics" },
    { name: "Infosys", sector: "Digital Services & Consulting" },
  ];

  return (
    <section
      id="clients"
      className="site-section py-28 overflow-hidden"
    >
      {/* Inline keyframes for seamless marquee scrolling */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee-left 44s linear infinite;
          will-change: transform;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee-right 48s linear infinite;
          will-change: transform;
        }
        .marquee-wrapper:hover .animate-marquee-left,
        .marquee-wrapper:hover .animate-marquee-right {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation-play-state: paused;
          }
        }
      `}</style>

      <SectionBackdrop variant="blue" />

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-500/5 text-cyan-400 text-xs font-semibold tracking-[3px] uppercase mb-6"
        >
          <Sparkles size={14} />
          Alumni & Mentor Network
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black tracking-tight text-white"
        >
          Where Our Alumni &amp; Mentors Have Worked
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
        >
          Alumni and mentors have worked across these organizations. Their career paths reflect individual experience and do not imply a client, hiring, or partnership relationship with Technical One.
        </motion.p>
      </div>

      {/* Dual-Track Infinite Marquee */}
      <div className="relative z-10 marquee-wrapper space-y-6">
        {/* Left & Right Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[#090d16] to-transparent sm:w-24 md:w-44" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#090d16] to-transparent sm:w-24 md:w-44" />

        {/* Row 1: Leftward Scroll */}
        <div className="overflow-hidden">
          <div className="animate-marquee-left">
            {[...clients, ...clients].map((client, index) => (
              <div key={`row1-${index}`} className="pr-6">
                <div className="group flex items-center gap-4 px-7 py-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.06] transition-all duration-300 min-w-[270px]">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shrink-0">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg tracking-tight group-hover:text-cyan-300 transition-colors">
                      {client.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {client.sector}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Scroll */}
        <div className="overflow-hidden">
          <div className="animate-marquee-right">
            {[...ecosystemPartners, ...ecosystemPartners].map(
              (partner, index) => (
                <div key={`row2-${index}`} className="pr-6">
                  <div className="group flex items-center gap-4 px-7 py-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-indigo-400/50 hover:bg-white/[0.05] transition-all duration-300 min-w-[270px]">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform shrink-0">
                      <CheckCircle2 size={22} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg tracking-tight group-hover:text-indigo-300 transition-colors">
                        {partner.name}
                      </h4>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {partner.sector}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Bottom Partnership CTA Banner */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl p-8 md:p-12 border border-white/10 bg-gradient-to-r from-white/[0.04] via-cyan-950/20 to-indigo-950/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              Looking for Custom Tech Solutions or{" "}
              <span className="text-cyan-400">Pre-Trained Talent?</span>
            </h3>
            <p className="text-gray-400 mt-2.5 max-w-xl text-sm md:text-base leading-relaxed">
              Partner with Technical One for end-to-end web, Java, AI/ML, and
              BI project delivery—or hire job-ready engineers trained on live
              client workflows.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 shadow-lg shadow-cyan-500/20 transition-all"
          >
            Partner With Us
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}