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
    <nav aria-label="Primary navigation" className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]">
      <div
        className="
          nav-dock
          flex items-center gap-0.5 sm:gap-1.5 md:gap-3 overflow-x-auto
          max-w-full
          px-1.5 py-1.5 sm:px-3 sm:py-2 md:px-5 md:py-3
          rounded-full
          border border-white/10
          bg-black/60
          backdrop-blur-2xl
          shadow-[0_0_40px_rgba(34,211,238,0.20)]
        "
      >
        {navLinks.map((link) => {
          const Icon = link.icon;

          const LinkComponent = link.route ? Link : "a";
          return (
            <LinkComponent
              key={link.name}
              {...(link.route ? { to: link.href } : { href: link.href })}
              aria-label={link.name}
              className="group relative flex-shrink-0"
            >
              <div
                className="
                  w-7 h-7 sm:w-9 sm:h-9 md:w-12 md:h-12
                  rounded-full
                  flex items-center justify-center
                  border border-white/10
                  bg-white/5
                  hover:bg-cyan-500/10
                  hover:border-cyan-400
                  hover:scale-110
                  active:scale-95
                  transition-all
                  duration-300
                "
              >
                <Icon
                  className="
                    w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5
                    text-gray-300
                    group-hover:text-cyan-400
                    transition-colors
                  "
                />
              </div>

              {/* Tooltip */}
              <span
                className="
                  absolute
                  top-full
                  mt-3
                  left-1/2
                  -translate-x-1/2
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
                  transition-all
                  duration-200
                  pointer-events-none
                  z-50
                "
              >
                {link.name}
              </span>
            </LinkComponent>
          );
        })}
      </div>
    </nav>
  );
}