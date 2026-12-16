import {
  Home,
  Building2,
  GraduationCap,
  FolderKanban,
  Clock3,
  Users,
  MessageSquareQuote,
  Mail,
  BadgeCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const navLinks = [
    {
      name: "Home",
      href: "#home",
      icon: Home,
      iconClass: "text-cyan-200",
      surfaceClass: "border-cyan-200/20 bg-cyan-300/[0.08]",
      hoverClass: "hover:border-cyan-200/50 hover:bg-cyan-300/[0.15]",
    },
    {
      name: "Clients",
      href: "#clients",
      icon: Building2,
      iconClass: "text-sky-200",
      surfaceClass: "border-sky-200/20 bg-sky-300/[0.08]",
      hoverClass: "hover:border-sky-200/50 hover:bg-sky-300/[0.15]",
    },
    {
      name: "Internships",
      href: "#internships",
      icon: GraduationCap,
      iconClass: "text-violet-200",
      surfaceClass: "border-violet-200/20 bg-violet-300/[0.08]",
      hoverClass: "hover:border-violet-200/50 hover:bg-violet-300/[0.15]",
    },
    {
      name: "Projects",
      href: "#projects",
      icon: FolderKanban,
      iconClass: "text-blue-200",
      surfaceClass: "border-blue-200/20 bg-blue-300/[0.08]",
      hoverClass: "hover:border-blue-200/50 hover:bg-blue-300/[0.15]",
    },
    {
      name: "Timeline",
      href: "#timeline",
      icon: Clock3,
      iconClass: "text-amber-200",
      surfaceClass: "border-amber-200/20 bg-amber-300/[0.07]",
      hoverClass: "hover:border-amber-200/50 hover:bg-amber-300/[0.14]",
    },
    {
      name: "Data Head",
      href: "#leadership",
      icon: Users,
      iconClass: "text-indigo-200",
      surfaceClass: "border-indigo-200/20 bg-indigo-300/[0.08]",
      hoverClass: "hover:border-indigo-200/50 hover:bg-indigo-300/[0.15]",
    },
    {
      name: "Testimonials",
      href: "#testimonials",
      icon: MessageSquareQuote,
      iconClass: "text-fuchsia-200",
      surfaceClass: "border-fuchsia-200/20 bg-fuchsia-300/[0.08]",
      hoverClass: "hover:border-fuchsia-200/50 hover:bg-fuchsia-300/[0.15]",
    },
    {
      name: "Contact",
      href: "#contact",
      icon: Mail,
      iconClass: "text-teal-200",
      surfaceClass: "border-teal-200/20 bg-teal-300/[0.08]",
      hoverClass: "hover:border-teal-200/50 hover:bg-teal-300/[0.15]",
    },
    {
      name: "Verify Certificate",
      href: "/verify",
      icon: BadgeCheck,
      route: true,
      iconClass: "text-emerald-200",
      surfaceClass: "border-emerald-200/20 bg-emerald-300/[0.08]",
      hoverClass: "hover:border-emerald-200/50 hover:bg-emerald-300/[0.15]",
    },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan-300 focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      <nav aria-label="Primary navigation" className="fixed left-1/2 top-4 z-50 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 md:top-6">
      <div
        className="
          nav-dock
          flex items-center justify-center gap-0.5
          max-w-full overflow-x-auto
          px-1 py-1 sm:gap-1 sm:px-2 sm:py-2
          rounded-full
          border border-white/15
          bg-gradient-to-r from-slate-950/90 via-indigo-950/85 to-slate-950/90
          backdrop-blur-2xl
          shadow-[0_12px_40px_rgba(2,6,23,0.55),0_0_30px_rgba(34,211,238,0.12),0_0_38px_rgba(139,92,246,0.1)]
        "
      >
        {navLinks.map((link, index) => {
          const Icon = link.icon;
          const tooltipPosition =
            index === 0
              ? "left-0 translate-x-0"
              : index === navLinks.length - 1
                ? "left-auto right-0 translate-x-0"
                : "left-1/2 -translate-x-1/2";
          const LinkComponent = link.route ? Link : "a";
          return (
            <LinkComponent
              key={link.name}
              {...(link.route ? { to: link.href } : { href: link.href })}
              aria-label={link.name}
              className="group relative flex flex-shrink-0 items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition duration-200 sm:h-9 sm:w-9 md:h-10 md:w-10 ${link.surfaceClass} ${link.hoverClass} group-hover:scale-[1.04] group-active:scale-95`}
              >
                <Icon
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${link.iconClass}`}
                />
              </div>

              {/* Tooltip */}
              <span
                className={`
                  absolute
                  top-full
                  mt-2
                  ${tooltipPosition}
                  px-3
                  py-1
                  rounded-lg
                  bg-black/90
                  border border-white/10
                  text-white
                  text-xs
                  font-medium
                  whitespace-nowrap
                  shadow-lg
                  opacity-0
                  translate-y-1
                  group-hover:opacity-100
                  group-hover:translate-y-0
                  group-focus-visible:opacity-100
                  group-focus-visible:translate-y-0
                  transition-all
                  duration-200
                  pointer-events-none
                  z-50
                `}
              >
                {link.name}
              </span>
            </LinkComponent>
          );
        })}
      </div>
      </nav>
    </>
  );
}