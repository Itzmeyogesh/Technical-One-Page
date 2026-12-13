export default function SectionBackdrop({ variant = "cyan" }) {
  return (
    <div
      aria-hidden="true"
      className={`section-backdrop section-backdrop--${variant}`}
    >
      <div className="section-backdrop__glow section-backdrop__glow--primary" />
      <div className="section-backdrop__glow section-backdrop__glow--secondary" />
      <div className="section-backdrop__orbit" />
      <div className="section-backdrop__beam" />
      <div className="section-backdrop__horizon" />
    </div>
  );
}
