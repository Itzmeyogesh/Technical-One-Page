import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronDown } from "lucide-react";
import SectionBackdrop from "../components/SectionBackdrop";

export default function Testimonials() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleCard = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const testimonials = [
    {
      name: "Priyadarshini R",
      role: "AI Application Developer at Tech Jose",
      review:
        "My AI/ML internship at Technical One gave me hands-on experience in building machine learning workflows, preprocessing real datasets, and developing functional AI applications. The structured mentorship and weekly project sprints directly helped me secure my role as an AI Application Developer at Tech Jose.",
    },
    {
      name: "Keerthi Darapaneni",
      role: "AI/ML Intern",
      review:
        "Worked on real client AI and Machine Learning projects at Technical One. The practical exposure to industry-level datasets, model development, and deployment significantly enhanced my technical skills.",
    },
    {
      name: "Sakshi Pawar",
      role: "Web Development Trainer",
      review:
        "The internship experience strengthened my technical foundation and communication skills. Today, I work as a Web Development Trainer and mentor aspiring developers.",
    },
    {
      name: "Vasanth Prakasam",
      role: "Placed at Amazon",
      review:
        "Technical One provided valuable project exposure, mentorship, and industry insights that helped me build confidence and advance my professional career.",
    },
    {
      name: "Shubham Patra",
      role: "Placed at Clogic Softech",
      review:
        "Working on live projects and collaborating with experienced mentors prepared me for real-world software development challenges and professional growth.",
    },
    {
      name: "Kartiki Nandeshwar",
      role: "Startup Website Designer",
      review:
        "Designed and developed a complete startup website during the internship. The experience improved my UI/UX design, frontend development, and client communication skills.",
    },
    {
      name: "Priyadarshini M",
      role: "Python Engineer at Infosys",
      review:
        "My internship at Technical One provided hands-on experience with Python development, real-world projects, and industry best practices. The mentorship and practical learning helped me secure a Python Engineer position at Infosys with confidence.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="site-section py-32 px-6 overflow-hidden"
    >
      <SectionBackdrop variant="violet" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-20">
          <span className="section-tag">
            SUCCESS STORIES
          </span>

          <h2 className="section-title">
            What Our Interns Achieved
          </h2>

          <p className="section-description">
            Real success stories from students and professionals who
            completed internships and projects at Technical One. Click any card to read their full story.
          </p>
        </div>

        {/* Minimized / Expandable Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {testimonials.map((item, index) => {
            const isOpen = expandedIndex === index;

            return (
              <motion.article
                key={item.name}
                layout
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleCard(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${isOpen ? "Close" : "Read"} ${item.name}'s story`}
                aria-expanded={isOpen}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`glass w-full rounded-[28px] p-6 relative overflow-hidden text-left border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  isOpen
                    ? "border-cyan-400/50 bg-white/[0.06]"
                    : "border-white/10 hover:border-cyan-400/30"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-4">
                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/15 bg-gradient-to-br from-cyan-300/15 to-indigo-400/10 text-sm font-bold text-cyan-100">
                      {item.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg text-white">
                        {item.name}
                      </h3>
                      <p className="text-cyan-300 text-sm font-medium mt-0.5">
                        {item.role}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                        {isOpen ? "Close story" : "Read intern story"}
                        <span aria-hidden="true" className="text-cyan-300">↗</span>
                      </span>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-2.5 rounded-full bg-white/5 text-cyan-400 shrink-0"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>

                {/* Expandable Review Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`intern-story-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 mt-5 border-t border-white/10">
                        <Quote
                          size={28}
                          aria-hidden="true"
                          className="text-cyan-400/70 mb-3"
                        />
                        <blockquote className="text-gray-300 text-sm leading-7">
                          “{item.review}”
                        </blockquote>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black gradient-text">
              500+
            </h3>

            <p className="text-gray-400 mt-3">
              Interns Trained
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black gradient-text">
              100+
            </h3>

            <p className="text-gray-400 mt-3">
              Projects Delivered
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black gradient-text">
              50+
            </h3>

            <p className="text-gray-400 mt-3">
              Placement Success Stories
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}