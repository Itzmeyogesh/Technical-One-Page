import { useMotionTemplate, useMotionValue, motion } from "framer-motion";

export default function SpotlightCard({
  as = "article",
  className = "",
  children,
  ...props
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.075), transparent 78%)`;
  const borderGlow = useMotionTemplate`radial-gradient(180px circle at ${mouseX}px ${mouseY}px, rgba(103, 232, 249, 0.55), transparent 78%)`;
  const Card = as === "button" ? motion.button : motion.article;

  const trackPointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  };

  return (
    <Card
      {...props}
      onMouseMove={trackPointer}
      className={`spotlight-card glass ${className}`}
      style={{ "--spotlight-border": borderGlow }}
    >
      <motion.div className="spotlight-follow" style={{ background: glow }} aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </Card>
  );
}
