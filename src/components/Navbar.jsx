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
    },
    {
      name: "Clients",
      href: "#clients",
      icon: Building2,
    },
    {
      name: "Internships",
      href: "#internships",
      icon: GraduationCap,
    },
    {
      name: "Projects",
      href: "#projects",
      icon: FolderKanban,
    },
    {
      name: "Timeline",
      href: "#timeline",
      icon: Clock3,
    },
    {
      name: "Data Head",
      href: "#leadership",
      icon: Users,
    },
    {
      name: "Testimonials",
      href: "#testimonials",
      icon: MessageSquareQuote,
    },
    {
      name: "Contact",
      href: "#contact",
      icon: Mail,
    },
    {
      name: "Verify Certificate",
      href: "/verify",
      icon: BadgeCheck,
      route: true,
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
          bg-slate-950/75
          backdrop-blur-2xl
          shadow-[0_12px_40px_rgba(2,6,23,0.55),0_0_30px_rgba(34,211,238,0.12)]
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
              className="group relative flex flex-shrink-0 items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 xl:px-1.5"
            >
              <div
                className="
                  flex h-7 w-7 items-center justify-center
                  sm:h-9 sm:w-9 md:h-10 md:w-10
                  rounded-full
                  border border-white/10
                  bg-white/5
                  transition duration-200
                  hover:scale-[1.03] hover:border-cyan-300/50 hover:bg-cyan-300/10
                  active:scale-95
                "
              >
                <Icon
                  className="
                    h-4 w-4 shrink-0 text-slate-300 transition-colors
                    group-hover:text-cyan-200
                  "
                />
              </div>
              <span className="hidden whitespace-nowrap text-xs font-medium text-slate-300 transition-colors group-hover:text-cyan-100 xl:inline">
                {link.name}
              </span>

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
                  xl:hidden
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