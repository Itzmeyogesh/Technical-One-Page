import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  BadgeCheck,
  Download,
  LockKeyhole,
  Printer,
  Upload,
  Users,
} from "lucide-react";
import { tracksData } from "../data/tracksData";
import { getLocalCredentials, saveLocalCredential } from "../data/verifiedCredentials";

const year = new Date().getFullYear();
const defaultStart = `${year + 1}-01-05`;
const defaultEnd = `${year + 1}-02-01`;
const defaultIssueDate = new Date().toISOString().slice(0, 10);
const typeNames = { offer: "Internship Offer Letter", certificate: "Internship Completion Certificate" };
const workModes = ["Remote", "Hybrid - Koregaon Park, Pune"];

function createCredentialId(type) {
  const prefix = type === "offer" ? "OFF" : "CERT";
  const yearPrefix = `T1-${prefix}-${year}-`;
  const usedIds = new Set(getLocalCredentials().map((record) => record.credentialId));
  for (let sequence = 1; sequence <= 999; sequence += 1) {
    const id = `${yearPrefix}${String(sequence).padStart(3, "0")}`;
    if (!usedIds.has(id)) return id;
  }
  throw new Error(`All ${prefix} credential IDs for ${year} have been used in this browser.`);
}

function calculateDuration(startDate, endDate) {
  if (!startDate || !endDate) return "Dates not set";
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return "Check date range";
  const days = Math.max(1, Math.ceil((end - start) / 86400000) + 1);
  const weeks = Math.ceil(days / 7);
  const months = Math.max(1, Math.round(days / 30.44));
  return `${weeks} week${weeks === 1 ? "" : "s"} · ${months} month${months === 1 ? "" : "s"}`;
}

function displayDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function parseCsvRow(line) {
  const cells = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"' && line[index + 1] === '"' && quoted) {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += character;
    }
  }
  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  cells.push(cell.trim());
  return cells;
}

function parseRoster(text) {
  const content = text.trim();
  if (!content) throw new Error("Paste CSV or JSON rows before importing.");
  let rows;
  if (content.startsWith("[") || content.startsWith("{")) {
    const parsed = JSON.parse(content);
    rows = Array.isArray(parsed) ? parsed : [parsed];
  } else {
    const lines = content.split(/\r?\n/).filter((line) => line.trim());
    const headers = parseCsvRow(lines.shift()).map((header) => header.toLowerCase());
    rows = lines.map((line) => Object.fromEntries(parseCsvRow(line).map((value, index) => [headers[index], value])));
  }
  return rows
    .map((row) => ({
      name: String(row.name || "").trim(),
      college: String(row.college || "").trim(),
      domain: String(row.domain || "").trim(),
      startDate: String(row.startDate || row.startdate || "").trim(),
      endDate: String(row.endDate || row.enddate || "").trim(),
    }))
    .filter((row) => row.name);
}

function makeDocumentRecord(form, duration) {
  return {
    credentialId: form.credentialId,
    documentType: form.documentType,
    name: form.name.trim(),
    college: form.college.trim(),
    domain: form.domain,
    roleTitle: form.roleTitle.trim(),
    startDate: form.startDate,
    endDate: form.endDate,
    duration,
    workMode: form.workMode,
    issueDate: form.issueDate,
  };
}

function Field({ label, children }) {
  return (
    <label className="block text-sm font-medium text-slate-300">
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

const inputClass = "w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-white shadow-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400";

export default function DocumentGenerator() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem("technical-one-admin-unlocked") === "true");
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [form, setForm] = useState(() => ({
    documentType: "offer",
    name: "",
    college: "",
    domain: tracksData[0].title,
    roleTitle: tracksData[0].role,
    startDate: defaultStart,
    endDate: defaultEnd,
    workMode: workModes[0],
    issueDate: defaultIssueDate,
    credentialId: createCredentialId("offer"),
  }));
  const [zoom, setZoom] = useState(0.75);
  const [importOpen, setImportOpen] = useState(false);
  const [rosterText, setRosterText] = useState("");
  const [roster, setRoster] = useState([]);
  const [activeRoster, setActiveRoster] = useState(0);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const sheetRef = useRef(null);

  const duration = useMemo(() => calculateDuration(form.startDate, form.endDate), [form.startDate, form.endDate]);
  const verifyUrl = `https://www.technical-one.com/verify?id=${encodeURIComponent(form.credentialId)}`;
  const printScale = zoom;
  const previewWidth = 794 * printScale;
  const previewHeight = 1123 * printScale;

  const updateForm = (field, value) => {
    setForm((current) => {
      const updated = { ...current, [field]: value };
      if (field === "documentType") updated.credentialId = createCredentialId(value);
      if (field === "domain") {
        const selectedTrack = tracksData.find((track) => track.title === value);
        updated.roleTitle = selectedTrack?.role || current.roleTitle;
      }
      return updated;
    });
    setNotice("");
    setError("");
  };

  const saveCredential = () => {
    if (!form.name.trim()) throw new Error("Enter the intern's full name before issuing a document.");
    if (duration === "Check date range" || duration === "Dates not set") {
      throw new Error("Enter a valid start and end date before issuing a document.");
    }
    const record = makeDocumentRecord(form, duration);
    saveLocalCredential(record);
    setNotice(`${form.credentialId} is saved in this browser and can now be verified here.`);
  };

  const handleIssue = () => {
    try {
      saveCredential();
      setError("");
    } catch (issueError) {
      console.error("Unable to issue credential.", issueError);
      setError(issueError.message);
    }
  };

  const downloadPdf = async () => {
    try {
      if (!sheetRef.current) throw new Error("The document preview is not ready.");
      saveCredential();
      const element = sheetRef.current;
      const dataUrl = await toPng(element, {
        cacheBust: true,
        backgroundColor: "#ffffff",
        width: element.scrollWidth,
        height: element.scrollHeight,
        pixelRatio: 3,
        style: { transform: "none", transformOrigin: "top left" },
      });
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297, undefined, "FAST");
      pdf.save(`${form.credentialId}.pdf`);
      setError("");
      setNotice(`${form.credentialId} PDF downloaded and verification record saved.`);
    } catch (exportError) {
      console.error("Unable to export the print-ready PDF.", exportError);
      setError(exportError.message || "PDF export failed. Please try again or use the print option.");
    }
  };

  const importRoster = () => {
    try {
      const imported = parseRoster(rosterText);
      if (!imported.length) throw new Error("No roster entries with a name were found.");
      setRoster(imported);
      setActiveRoster(0);
      setForm((current) => ({ ...current, ...imported[0], credentialId: createCredentialId(current.documentType) }));
      setImportOpen(false);
      setRosterText("");
      setNotice(`${imported.length} intern${imported.length === 1 ? "" : "s"} imported. Select a roster entry above the panel to switch interns.`);
      setError("");
    } catch (importError) {
      console.error("Unable to import intern roster.", importError);
      setError(`Import failed: ${importError.message}`);
    }
  };

  const selectRosterEntry = (index) => {
    const intern = roster[index];
    setActiveRoster(index);
    setForm((current) => {
      const track = tracksData.find((item) => item.title === intern.domain || item.id === intern.domain);
      return {
        ...current,
        ...intern,
        domain: track?.title || current.domain,
        roleTitle: track?.role || current.roleTitle,
        credentialId: createCredentialId(current.documentType),
      };
    });
    setNotice("");
    setError("");
  };

  const lockStudio = () => {
    sessionStorage.removeItem("technical-one-admin-unlocked");
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <main className="bg-grid flex min-h-screen items-center justify-center px-5 py-12 text-white">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const expectedPin = import.meta.env.VITE_ADMIN_PIN || "T1ADMIN2026";
            if (pin === expectedPin) {
              sessionStorage.setItem("technical-one-admin-unlocked", "true");
              setUnlocked(true);
              setPinError("");
            } else {
              setPinError("That passkey doesn't match. Try again.");
            }
          }}
          className="glass w-full max-w-md rounded-3xl p-7 sm:p-9"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-cyan-300"><ArrowLeft size={16} /> Back to Technical One</Link>
          <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200"><LockKeyhole size={23} /></div>
          <h1 className="mt-5 text-3xl font-bold">Document studio</h1>
          <p className="mt-2 leading-6 text-slate-400">Enter the admin passkey to create offer letters and certificates.</p>
          <label htmlFor="admin-pin" className="mt-6 block text-sm font-medium text-slate-300">Admin passkey</label>
          <input id="admin-pin" type="password" autoComplete="current-password" value={pin} onChange={(event) => setPin(event.target.value)} className={`${inputClass} mt-2`} />
          {pinError && <p role="alert" className="mt-2 text-sm text-rose-300">{pinError}</p>}
          <button type="submit" className="mt-5 w-full rounded-xl bg-cyan-300 px-4 py-3 font-bold text-slate-950 hover:bg-cyan-200">Unlock studio</button>
          <p className="mt-5 text-xs leading-5 text-slate-500">This is a client-side access gate for an internal tool, not server-side authentication. Protect production access at the hosting or API layer as well.</p>
        </form>
      </main>
    );
  }

  const scaleContainerStyle = {
    width: `${previewWidth}px`,
    height: `${previewHeight}px`,
  };
  const scaleSheetStyle = { transform: `scale(${printScale})` };

  return (
    <main className="bg-grid min-h-screen text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300"><ArrowLeft size={16} /> Technical One</Link>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setImportOpen(true)} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:border-cyan-300/40"><Users size={16} /> Import roster</button>
          <button type="button" onClick={lockStudio} className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-400 hover:text-white">Lock</button>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-8">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Admin workspace</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Document generator</h1>
          <p className="mt-2 text-sm text-slate-400">Create print-ready A4 documents and verifiable browser-local records.</p>
        </div>

        {roster.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Imported roster</span>
            {roster.map((intern, index) => (
              <button key={`${intern.name}-${index}`} type="button" onClick={() => selectRosterEntry(index)} className={`rounded-lg px-3 py-2 text-sm ${index === activeRoster ? "bg-cyan-300 text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                {intern.name}
              </button>
            ))}
          </div>
        )}

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(350px,0.68fr)_minmax(600px,1fr)]">
          <section className="glass rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">Document details</h2>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs text-cyan-200">{form.credentialId}</span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Document type">
                <select value={form.documentType} onChange={(event) => updateForm("documentType", event.target.value)} className={inputClass}>
                  <option value="offer">Internship Offer Letter</option>
                  <option value="certificate">Internship Completion Certificate</option>
                </select>
              </Field>
              <Field label="Intern full name">
                <input value={form.name} onChange={(event) => updateForm("name", event.target.value)} className={inputClass} placeholder="Full name" />
              </Field>
              <Field label="College / University">
                <input value={form.college} onChange={(event) => updateForm("college", event.target.value)} className={inputClass} placeholder="Institution name" />
              </Field>
              <Field label="Domain">
                <select value={form.domain} onChange={(event) => updateForm("domain", event.target.value)} className={inputClass}>
                  {tracksData.map((track) => <option key={track.id} value={track.title}>{track.title}</option>)}
                </select>
              </Field>
              <Field label="Role title">
                <input value={form.roleTitle} onChange={(event) => updateForm("roleTitle", event.target.value)} className={inputClass} />
              </Field>
              <Field label="Work mode">
                <select value={form.workMode} onChange={(event) => updateForm("workMode", event.target.value)} className={inputClass}>
                  {workModes.map((mode) => <option key={mode} value={mode}>{mode}</option>)}
                </select>
              </Field>
              <Field label="Start date">
                <input type="date" value={form.startDate} onChange={(event) => updateForm("startDate", event.target.value)} className={inputClass} />
              </Field>
              <Field label="End date">
                <input type="date" value={form.endDate} onChange={(event) => updateForm("endDate", event.target.value)} className={inputClass} />
              </Field>
              <Field label="Calculated duration">
                <input readOnly value={duration} className={`${inputClass} cursor-not-allowed text-slate-400`} />
              </Field>
              <Field label="Issue date">
                <input type="date" value={form.issueDate} onChange={(event) => updateForm("issueDate", event.target.value)} className={inputClass} />
              </Field>
            </div>

            <div className="mt-5 rounded-xl border border-cyan-300/10 bg-cyan-300/[0.04] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Credential ID</p>
              <p className="mt-1 font-mono text-sm text-white">{form.credentialId}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">Unique within this browser's stored records. Save or download to enable local verification.</p>
            </div>

            {error && <p role="alert" className="mt-4 rounded-lg border border-rose-300/20 bg-rose-300/[0.06] p-3 text-sm text-rose-200">{error}</p>}
            {notice && <p role="status" className="mt-4 rounded-lg border border-emerald-300/20 bg-emerald-300/[0.06] p-3 text-sm text-emerald-200">{notice}</p>}

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <button type="button" onClick={handleIssue} className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/[0.08] px-3 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-300/[0.14]">
                <BadgeCheck size={17} /> Save for verification
              </button>
              <button type="button" onClick={downloadPdf} className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-3 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200">
                <Download size={17} /> Download print-ready PDF
              </button>
            </div>
            <button type="button" onClick={() => window.print()} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5">
              <Printer size={16} /> Print A4 sheet
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-500">Records saved here are stored in this browser only. They are not published to a central verification service.</p>
          </section>

          <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div><h2 className="font-semibold">Live A4 preview</h2><p className="mt-1 text-xs text-slate-500">210 × 297 mm · White print canvas</p></div>
              <div className="inline-flex rounded-lg border border-white/10 bg-slate-950 p-1">
                {[0.75, 1].map((scale) => (
                  <button key={scale} type="button" onClick={() => setZoom(scale)} className={`rounded-md px-3 py-1.5 text-xs ${zoom === scale ? "bg-cyan-300 text-slate-950" : "text-slate-400 hover:text-white"}`}>
                    {scale === 1 ? "100%" : "75%"}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-auto pb-2">
              <div className="mx-auto" style={scaleContainerStyle}>
                <article ref={sheetRef} className="document-sheet" style={scaleSheetStyle}>
                  <div className="document-topline" />
                  <header className="document-header">
                    <div className="document-brand-mark">T<span>1</span></div>
                    <div>
                      <p className="document-brand">TECHNICAL ONE</p>
                      <p className="document-brand-subtitle">Technology · Learning · Innovation</p>
                    </div>
                    <div className="document-contact">
                      <p>www.technical-one.com</p>
                      <p>hr@technical-one.com</p>
                      <p>MSME Reg: UDYAM-MH-05-0075541</p>
                    </div>
                  </header>
                  <div className="document-divider" />
                  <p className="document-date">Pune, {displayDate(form.issueDate)}</p>
                  <h1 className="document-title">{typeNames[form.documentType]}</h1>
                  <p className="document-reference">Credential ID: {form.credentialId}</p>

                  {form.documentType === "offer" ? (
                    <div className="document-body">
                      <p>Dear <strong>{form.name || "[Intern Full Name]"}</strong>,</p>
                      <p>We are pleased to offer you an internship with Technical One as a <strong>{form.roleTitle || "[Role Title]"}</strong> in the <strong>{form.domain}</strong> domain.</p>
                      <p>{form.college ? <>As a student of <strong>{form.college}</strong>, you are scheduled to intern from </> : <>You are scheduled to intern from </>}<strong>{displayDate(form.startDate)}</strong> to <strong>{displayDate(form.endDate)}</strong>, for a duration of <strong>{duration}</strong>. The work mode will be <strong>{form.workMode}</strong>.</p>
                      <p>During this period, you will participate in guided learning, practical assignments, and project work relevant to your track. Your progress will be supported through mentor feedback and regular reviews.</p>
                      <p>Please confirm your acceptance and coordinate any onboarding details with our HR team at <strong>hr@technical-one.com</strong>.</p>
                      <p>We look forward to supporting your learning journey.</p>
                      <p className="document-signoff">Sincerely,</p>
                    </div>
                  ) : (
                    <div className="document-body certificate-copy">
                      <p className="certificate-lead">This is to certify that</p>
                      <p className="certificate-name">{form.name || "[Intern Full Name]"}</p>
                      <p>of <strong>{form.college || "[College / University]"}</strong> has successfully completed an internship with Technical One as a <strong>{form.roleTitle || "[Role Title]"}</strong> in the <strong>{form.domain}</strong> domain.</p>
                      <p>The internship was completed from <strong>{displayDate(form.startDate)}</strong> to <strong>{displayDate(form.endDate)}</strong> ({duration}) in <strong>{form.workMode}</strong> mode.</p>
                      <p>We acknowledge the commitment and practical work demonstrated during the program and wish them continued success in their professional journey.</p>
                    </div>
                  )}

                  <div className="document-signature-area">
                    <div className="document-signature">
                      <p className="signature-script">Yogesh Maske</p>
                      <div className="signature-line" />
                      <p className="signature-name">Yogesh Maske</p>
                      <p className="signature-role">Founder &amp; CEO · Technical One</p>
                    </div>
                    <div className="document-qr">
                      <QRCodeSVG value={verifyUrl} size={104} level="H" includeMargin />
                      <p>Scan to verify</p>
                    </div>
                  </div>
                  <footer className="document-footer">
                    <p>The Hub Building, Meera Nagar, Koregaon Park, Pune, Maharashtra</p>
                    <p>UDYAM-MH-05-0075541 · {form.credentialId}</p>
                  </footer>
                  <div className="document-bottomline" />
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>

      {importOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setImportOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="roster-title" className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1220] p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div><h2 id="roster-title" className="text-xl font-bold">Import intern roster</h2><p className="mt-1 text-sm text-slate-400">Paste JSON or CSV with name, college, domain, startDate, endDate.</p></div>
              <button type="button" onClick={() => setImportOpen(false)} aria-label="Close roster importer" className="rounded-lg p-2 text-slate-400 hover:text-white">×</button>
            </div>
            <textarea value={rosterText} onChange={(event) => setRosterText(event.target.value)} rows={10} placeholder={'name,college,domain,startDate,endDate\nAsha Rao,Example University,Modern Web Development,2027-01-05,2027-02-02'} className={`${inputClass} mt-5 resize-y font-mono text-xs leading-5`} />
            <p className="mt-2 text-xs text-slate-500">JSON example: <code className="text-slate-300">{'[{"name":"Asha Rao","college":"Example University","domain":"Modern Web Development","startDate":"2027-01-05","endDate":"2027-02-02"}]'}</code></p>
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setImportOpen(false)} className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300">Cancel</button>
              <button type="button" onClick={importRoster} className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950"><Upload size={16} /> Load roster</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
