import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronDown } from "lucide-react";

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
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full" />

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
              <motion.div
                key={index}
                layout
                onClick={() => toggleCard(index)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`glass rounded-[28px] p-6 relative overflow-hidden cursor-pointer border transition-colors ${
                  isOpen
                    ? "border-cyan-400/50 bg-white/[0.06]"
                    : "border-white/10 hover:border-cyan-400/30"
                }`}
              >
                {/* Minimized Header (Always Visible) */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-lg text-white">
                      {item.name}
                    </h4>
                    <p className="text-cyan-400 text-sm font-medium mt-0.5">
                      {item.role}
                    </p>
                    <div className="flex gap-1 mt-2.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill="currentColor"
                          className="text-yellow-400"
                        />
                      ))}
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
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 mt-5 border-t border-white/10">
                        <Quote
                          size={28}
                          className="text-cyan-400/70 mb-3"
                        />
                        <p className="text-gray-300 text-sm leading-7">
                          "{item.review}"
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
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