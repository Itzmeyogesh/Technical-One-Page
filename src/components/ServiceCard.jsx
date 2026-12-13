import { ArrowRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

export default function ServiceCard({
  icon,
  title,
  description,
}) {
  return (
    <SpotlightCard
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -10,
      }}
      className="
      rounded-3xl
      p-8
      group
      h-full
      "
    >
      <div className="relative z-10">
        {/* Icon */}
        <div
          className="
          w-20
          h-20
          rounded-3xl
          bg-gradient-to-r
          from-cyan-500
          via-blue-500
          to-purple-600
          flex
          items-center
          justify-center
          mb-6
          shadow-[0_0_30px_rgba(34,211,238,0.3)]
          "
        >
          {icon}
        </div>

        {/* Title */}
        <h3
          className="
          text-2xl
          font-bold
          mb-4
          text-white
          "
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="
          text-gray-300
          leading-8
          mb-6
          "
        >
          {description}
        </p>

        {/* Link */}
        <div
          className="
          inline-flex
          items-center
          gap-2
          text-cyan-400
          font-semibold
          group-hover:gap-3
          transition-all
          duration-300
          "
        >
          Learn More

          <ArrowRight size={18} />
        </div>
      </div>
    </SpotlightCard>
  );
}