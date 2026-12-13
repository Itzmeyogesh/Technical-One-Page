import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BadgeCheck, Building2, CircleHelp, ShieldCheck } from "lucide-react";
import { credentialIdPattern, findCredential } from "../data/verifiedCredentials";

const formatDate = (date) => {
  if (!date) return "Not provided";
  const parsed = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(parsed);
};

export default function VerifyCredential() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryId = (searchParams.get("id") || "").trim().toUpperCase();
  const [manualId, setManualId] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const credentialId = queryId || manualId;
  const submitted = Boolean(queryId) || hasSubmitted;
  const result =
    submitted && credentialIdPattern.test(credentialId)
      ? findCredential(credentialId)
      : null;

  const verify = (event) => {
    event.preventDefault();
    const normalizedId = credentialId.trim().toUpperCase();
    setManualId(normalizedId);
    setSearchParams(normalizedId ? { id: normalizedId } : {});
    setHasSubmitted(true);
  };

  const documentType = result?.documentType === "offer" ? "Internship Offer Letter" : "Internship Completion Certificate";

  return (
    <main className="bg-grid min-h-screen px-5 py-12 text-white sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          <Building2 size={17} /> Technical One
        </Link>

        <div className="mt-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-4 py-2 text-sm text-cyan-200">
            <ShieldCheck size={16} /> Credential verification
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">Verify a document</h1>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Enter the credential ID printed on a Technical One offer letter or completion certificate.
          </p>
        </div>

        <form onSubmit={verify} className="glass mt-9 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:p-5">
          <label htmlFor="credential-id" className="sr-only">Credential ID</label>
          <input
            id="credential-id"
            value={credentialId}
            onChange={(event) => {
              setManualId(event.target.value);
              setHasSubmitted(false);
              if (queryId) setSearchParams({});
            }}
            placeholder="T1-CERT-2026-001"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600 focus:border-cyan-300 focus:outline-none"
          />
          <button type="submit" className="rounded-xl bg-cyan-300 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-200">
            Verify credential
          </button>
        </form>

        {submitted && result && (
          <section aria-live="polite" className="mt-6 rounded-3xl border border-emerald-300/20 bg-emerald-300/[0.06] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="rounded-2xl bg-emerald-300/10 p-3 text-emerald-300"><BadgeCheck size={28} /></span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Verified Authentic Credential</p>
                <h2 className="mt-1 text-2xl font-bold text-white">{result.name}</h2>
                <p className="mt-1 text-sm text-slate-400">{documentType}</p>
              </div>
            </div>
            <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wider text-slate-500">Domain</dt><dd className="mt-1 font-medium text-slate-200">{result.domain || "Not provided"}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-slate-500">Duration</dt><dd className="mt-1 font-medium text-slate-200">{result.duration || "Not provided"}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-slate-500">Issue date</dt><dd className="mt-1 font-medium text-slate-200">{formatDate(result.issueDate)}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-slate-500">Credential ID</dt><dd className="mt-1 font-mono text-sm text-slate-200">{result.credentialId}</dd></div>
              <div className="sm:col-span-2"><dt className="text-xs uppercase tracking-wider text-slate-500">MSME registration</dt><dd className="mt-1 font-medium text-slate-200">UDYAM-MH-05-0075541</dd></div>
            </dl>
            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-slate-500">
              Record source: {result.source}. Records stored in a browser are verifiable only in that browser and are not a centrally hosted public registry.
            </p>
          </section>
        )}

        {submitted && !result && (
          <section aria-live="polite" className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-6">
            <div className="flex items-start gap-3">
              <CircleHelp className="mt-0.5 shrink-0 text-amber-300" size={21} />
              <div>
                <h2 className="font-semibold text-white">Credential not found</h2>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  {credentialIdPattern.test(credentialId)
                    ? "This ID is not in the published registry or this browser's issued-record registry. Check the ID or contact hr@technical-one.com."
                    : "Use the format T1-OFF-YYYY-XXX or T1-CERT-YYYY-XXX, then try again."}
                </p>
              </div>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-slate-500">
          Need help? <a className="text-cyan-300 hover:text-cyan-200" href="mailto:hr@technical-one.com">Contact HR</a>
        </p>
      </div>
    </main>
  );
}
