import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Link,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { tracksData } from "../data/tracksData";

const inputClassName =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/50 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-cyan-300/10";

export default function ContactForm({ selectedTrack = "" }) {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [domain, setDomain] = useState(selectedTrack);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/maqgywlj", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setDomain("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={status === "loading"}
      className="glass space-y-5 rounded-[2rem] p-6 sm:p-8"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
          Take the next step
        </p>
        <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Apply for an internship
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Share a few details and our team will be in touch.
        </p>
      </div>

      {/* Name */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">Full name</span>
        <span className="relative block">
          <User size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" name="name" autoComplete="name" placeholder="Your name" required className={inputClassName} />
        </span>
      </label>

      {/* Email */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">Email address</span>
        <span className="relative block">
          <Mail size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required className={inputClassName} />
        </span>
      </label>

      {/* Phone */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">Mobile number</span>
        <span className="relative block">
          <Phone size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" required className={inputClassName} />
        </span>
      </label>

      {/* College */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">College or university</span>
        <span className="relative block">
          <GraduationCap size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" name="college" autoComplete="organization" placeholder="Your college or university" required className={inputClassName} />
        </span>
      </label>

      {/* Domain */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">Internship domain</span>
        <select
          name="domain"
          required
          value={domain}
          onChange={(event) => setDomain(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm text-white transition focus:border-cyan-300/50 focus:outline-none focus:ring-2 focus:ring-cyan-300/10"
        >
          <option value="" className="bg-slate-900 text-gray-400">
            Select Internship Domain
          </option>
          {tracksData.map((track) => (
            <option key={track.id} value={track.title} className="bg-slate-900 text-white">
              {track.title}
            </option>
          ))}
        </select>
      </label>

      {/* Resume Drive Link */}
      <label className="block space-y-2">
        <span className="block text-xs font-semibold text-slate-300">Resume or portfolio link</span>
        <div className="relative">
          <Link size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="url"
            name="resume_link"
            placeholder="https://..."
            required
            className={inputClassName}
          />
        </div>
        <p className="pl-1 text-xs leading-5 text-slate-500">
          For Google Drive links, allow anyone with the link to view.
        </p>
      </label>

      {/* Message */}
      <label className="block">
        <span className="mb-2 block text-xs font-semibold text-slate-300">A little about you <span className="font-normal text-slate-500">(optional)</span></span>
        <textarea
          name="message"
          placeholder="What are you hoping to learn?"
          rows="4"
          className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-300/50 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-cyan-300/10"
        />
      </label>

      {/* Status Messages */}
      {status === "success" && (
        <div role="status" className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          <CheckCircle2 size={18} />
          <span>Application submitted successfully! We will get in touch soon.</span>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-300">
          <AlertCircle size={18} />
          <span>Something went wrong. Please check your details and try again.</span>
        </div>
      )}

      {/* Button */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="mx-auto flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_rgba(34,211,238,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(34,211,238,0.22)] active:translate-y-0 disabled:cursor-wait disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            Submitting...
            <Loader2 size={20} className="animate-spin" />
          </>
        ) : (
          <>
            Submit Application
            <Send size={20} />
          </>
        )}
      </button>
    </form>
  );
}