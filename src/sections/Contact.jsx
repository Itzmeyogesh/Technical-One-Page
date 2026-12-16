import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Mail, MapPin } from "lucide-react";
import ContactForm from "../components/ContactForm";
import SectionBackdrop from "../components/SectionBackdrop";

const officeAddress =
  "The Hub Building, Meera Nagar, Koregaon Park, Pune, Maharashtra";

export default function Contact({ selectedTrack }) {
  return (
    <section
      id="contact"
      className="site-section overflow-hidden px-6 py-24 sm:py-32"
    >
      <SectionBackdrop variant="teal" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 text-center sm:mb-20">
          <span className="section-tag">Let&apos;s get started</span>
          <h2 className="section-title">
            Your next step starts <span className="gradient-text">here</span>
          </h2>
          <p className="section-description">
            Tell us what you want to learn. We&apos;ll help you find the right
            internship track and answer your questions.
          </p>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-7">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="glass rounded-[2rem] p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Visit or reach out
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              We&apos;re here to help.
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Ask our team about programs, the application process, or what
              you&apos;ll build.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href="mailto:hr@technical-one.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-cyan-200/25 hover:bg-cyan-300/[0.04]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                  <Mail size={19} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-slate-400">Internship enquiries</span>
                  <span className="mt-1 block break-all text-sm font-semibold text-white group-hover:text-cyan-100">
                    hr@technical-one.com
                  </span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-slate-500 transition group-hover:text-cyan-200" />
              </a>

              <a
                href="mailto:datahead@technical-one.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-indigo-200/25 hover:bg-indigo-300/[0.04]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200">
                  <Mail size={19} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-slate-400">Data team</span>
                  <span className="mt-1 block break-all text-sm font-semibold text-white group-hover:text-indigo-100">
                    datahead@technical-one.com
                  </span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-slate-500 transition group-hover:text-indigo-200" />
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-300/10 text-teal-200">
                  <Building2 size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-slate-400">Pune workspace</span>
                  <span className="mt-1 block text-sm font-medium leading-6 text-white">
                    {officeAddress}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <MapPin size={14} aria-hidden="true" />
              MSME: UDYAM-MH-05-0075541
            </div>

            <div className="mt-6 h-56 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:h-64">
              <iframe
                title="Map showing Technical One in Koregaon Park, Pune"
                src="https://maps.google.com/maps?q=The%20Hub%20Building%20Koregaon%20Park%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <ContactForm
              key={selectedTrack || "default"}
              selectedTrack={selectedTrack}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
