import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Rocket,
  Briefcase,
  Activity,
  Award,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  FileCheck2,
  Calendar,
  X,
  UserCheck,
  Search,
  MapPin,
  Building2,
} from "lucide-react";

export default function Hero() {
  const [activeModal, setActiveModal] = useState(null); // "active-batch" | "alumni-portal" | null
  const [selectedJobId, setSelectedJobId] = useState("TO-2026-09");
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Office Premises & Floor Showcase (Swap local paths in /public/office/ when ready)
  const officeSlides = [
    {
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
      title: "Pinnacle Workspace — Executive Tech Floor",
      location: "The Hub Building, Koregaon Park, Pune",
      tag: "Main Innovation Floor",
    },
    {
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
      title: "Collaborative Engineering & Mentorship Bay",
      location: "Koregaon Park Corporate Office",
      tag: "Live Sprint Zone",
    },
    {
      image:
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1400&q=80",
      title: "Client Delivery & R&D Lab",
      location: "North Main Road, Pune 411036",
      tag: "AI & Core Research Wing",
    },
    {
      image:
        "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1400&q=80",
      title: "Executive Boardroom & Career Counseling Lounge",
      location: "Technical One Headquarters",
      tag: "Mock Interviews & Reviews",
    },
  ];

  // Auto-advance office carousel every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % officeSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [officeSlides.length]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % officeSlides.length);
  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + officeSlides.length) % officeSlides.length
    );

  // Active / Current Internship Batch Details
  const activeBatchDetails = {
    jobId: "3102191",
    batchCode: "JOB ID: 3102191",
    status: "Active Batch • Open",
    startDate: "November 2026 – January 2027",
    mode: "Online & Hybrid (Koregaon Park, Pune)",
    duration: "3 Months (Nov – Jan)",
    domains: [
      {
        title: "Web Development",
        tech: "React, Tailwind CSS, JavaScript, REST APIs",
        seats: "12 Seats Left",
      },
      {
        title: "Java Development",
        tech: "Core Java, OOP, JDBC, Servlets, Spring Basics",
        seats: "8 Seats Left",
      },
      {
        title: "AI / Machine Learning",
        tech: "Python, Pandas, Scikit-Learn, Model Pipelines",
        seats: "6 Seats Left",
      },
      {
        title: "Power BI & Analytics",
        tech: "DAX, Data Modeling, Interactive Dashboards",
        seats: "10 Seats Left",
      },
    ],
  };

  // Past Internships Grouped by Job ID -> Interns -> Performance & Certificate
  const pastInternshipRecords = [
    {
      jobId: "TO-2026-09",
      batchTitle: "Sep – Oct 2026 Cohort",
      domain: "AI / Machine Learning & Full Stack",
      interns: [
        {
          name: "Priyadarshini R",
          domain: "AI / Machine Learning",
          duration: "Sep 2026 – Oct 2026",
          score: "96%",
          grade: "A+ (Distinction)",
          project: "Predictive ML Pipeline & AI Application Workflow",
          attendance: "98%",
          certificateId: "CERT-TO-2026-0914",
          placementNote: "Placed as AI Application Developer at Tech Jose",
        },
        {
          name: "Keerthi Darapaneni",
          domain: "AI / Machine Learning",
          duration: "Sep 2026 – Oct 2026",
          score: "94%",
          grade: "A+ (Distinction)",
          project: "Industry Dataset Modeling & Classification Engine",
          attendance: "96%",
          certificateId: "CERT-TO-2026-0918",
          placementNote: "Completed Client AI Model Deployment",
        },
      ],
    },
    {
      jobId: "TO-2026-07",
      batchTitle: "Jul – Aug 2026 Cohort",
      domain: "Web Development & UI/UX",
      interns: [
        {
          name: "Kartiki Nandeshwar",
          domain: "Web Development",
          duration: "Jul 2026 – Aug 2026",
          score: "95%",
          grade: "A+ (Distinction)",
          project: "Responsive Startup Web Platform & UI Architecture",
          attendance: "97%",
          certificateId: "CERT-TO-2026-0705",
          placementNote: "Startup Website Designer",
        },
        {
          name: "Sakshi Pawar",
          domain: "Web Development",
          duration: "Jul 2026 – Aug 2026",
          score: "93%",
          grade: "A (Excellent)",
          project: "Full-Stack Frontend Modules & Component Library",
          attendance: "95%",
          certificateId: "CERT-TO-2026-0711",
          placementNote: "Web Development Trainer",
        },
      ],
    },
    {
      jobId: "TO-2026-05",
      batchTitle: "May – Jun 2026 Cohort",
      domain: "Software & Python Engineering",
      interns: [
        {
          name: "Priyadarshini M",
          domain: "Python & Backend Development",
          duration: "May 2026 – Jun 2026",
          score: "97%",
          grade: "A+ (Distinction)",
          project: "Automated Backend Services & Data Processing",
          attendance: "99%",
          certificateId: "CERT-TO-2026-0502",
          placementNote: "Placed as Python Engineer at Infosys",
        },
        {
          name: "Shubham Patra",
          domain: "Java & Software Development",
          duration: "May 2026 – Jun 2026",
          score: "92%",
          grade: "A (Excellent)",
          project: "Enterprise Web Module & API Integration",
          attendance: "94%",
          certificateId: "CERT-TO-2026-0509",
          placementNote: "Placed at Clogic Softech",
        },
      ],
    },
  ];

  const currentBatchGroup = pastInternshipRecords.find(
    (item) => item.jobId === selectedJobId
  );

  const openAlumniPortal = () => {
    setSelectedJobId(pastInternshipRecords[0].jobId);
    setSelectedIntern(null);
    setActiveModal("alumni-portal");
  };

  return (
    <section
      id="home"
      className="
      hero-typography
      relative
      min-h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      px-6
      pt-36
      pb-24
      "
    >
      {/* Premium Google Fonts: Space Grotesk (Display), Plus Jakarta Sans (Body), JetBrains Mono (Codes) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@700;800&display=swap');

        .hero-typography {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .font-display {
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.03em;
        }
        .font-code {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      {/* Background Lighting & Grid */}
      <div className="absolute inset-0 bg-grid opacity-80"></div>
      <div className="absolute -top-24 left-1/4 w-[540px] h-[540px] bg-cyan-500/15 blur-[180px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[540px] h-[540px] bg-purple-600/15 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Top Startup & Location Pill */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
          inline-flex
          flex-wrap
          justify-center
          items-center
          gap-3
          glass
          border border-cyan-400/25
          rounded-full
          px-6
          py-2.5
          mb-8
          shadow-[0_0_25px_rgba(34,211,238,0.12)]
          "
        >
          <GraduationCap size={18} className="text-cyan-400" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-gray-200">
            MSME Registered Tech Enterprise • Koregaon Park, Pune
          </span>
        </motion.div>

        {/* Eye-Catching Display Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="
          font-display
          text-white
          text-5xl
          sm:text-6xl
          md:text-7xl
          lg:text-[84px]
          font-extrabold
          leading-[1.06]
          "
        >
          Build Your Career With
          <span className="block mt-3 bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.28)]">
            Technical One
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="
          text-gray-300
          text-base
          sm:text-lg
          md:text-xl
          max-w-3xl
          mx-auto
          mt-7
          leading-relaxed
          font-normal
          "
        >
          Industry-driven Online &amp; Hybrid Internships in{" "}
          <span className="text-white font-semibold">
            Web Development, Java, AI / Machine Learning &amp; Power BI
          </span>
          . Work on live client builds at our Pune workspace with expert
          mentorship and verified placement support.
        </motion.p>

        {/* Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="
            px-8
            py-4
            rounded-full
            bg-gradient-to-r
            from-cyan-400
            via-sky-500
            to-indigo-600
            text-white
            flex
            items-center
            gap-3
            font-bold
            text-sm sm:text-base
            hover:scale-105
            transition-all
            duration-300
            shadow-[0_0_35px_rgba(34,211,238,0.4)]
            "
          >
            Apply Now
            <ArrowRight size={18} />
          </a>

          <a
            href="#internships"
            className="
            glass
            border border-white/15
            hover:border-cyan-400/50
            px-8
            py-4
            rounded-full
            font-semibold
            text-sm sm:text-base
            hover:scale-105
            transition-all
            duration-300
            "
          >
            Explore Programs
          </a>
        </motion.div>

        {/* Live Internship & Alumni Performance Quick-Access Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-7 flex flex-wrap justify-center gap-4"
        >
          {/* Option 1: Active Internship Details */}
          <button
            type="button"
            onClick={() => setActiveModal("active-batch")}
            className="
            group
            inline-flex
            items-center
            gap-3
            px-5
            py-3
            rounded-2xl
            bg-cyan-500/10
            border border-cyan-400/30
            hover:border-cyan-400
            hover:bg-cyan-500/20
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
            <Activity size={17} className="text-cyan-400" />
            <span className="text-sm font-semibold text-white">
              Active Internship
            </span>
            <span className="font-code text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              ID: {activeBatchDetails.jobId} (Nov–Jan)
            </span>
          </button>

          {/* Option 2: Old Interns Performance & Certificate Verification */}
          <button
            type="button"
            onClick={openAlumniPortal}
            className="
            group
            inline-flex
            items-center
            gap-3
            px-5
            py-3
            rounded-2xl
            bg-purple-500/10
            border border-purple-400/30
            hover:border-purple-400
            hover:bg-purple-500/20
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <Award size={17} className="text-purple-400" />
            <span className="text-sm font-semibold text-white">
              Alumni Performance &amp; Certificates
            </span>
            <span className="font-code text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">
              Verify Job ID
            </span>
          </button>
        </motion.div>

        {/* ================= OFFICE PREMISES & FLOOR CAROUSEL ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-16 max-w-5xl mx-auto text-left"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-[2.5px]">
              <Building2 size={15} />
              Our Workspace &amp; Tech Floor
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-gray-400">
              <MapPin size={14} className="text-cyan-400" />
              Pinnacle Workspace, The Hub Building, Koregaon Park, Pune
            </div>
          </div>

          <div className="relative rounded-[32px] overflow-hidden border border-white/15 bg-black/40 shadow-[0_25px_70px_rgba(0,0,0,0.65)] group">
            {/* Main Image Frame */}
            <div className="relative h-[300px] sm:h-[400px] md:h-[450px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  src={officeSlides[currentSlide].image}
                  alt={officeSlides[currentSlide].title}
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Cinematic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/35 to-transparent" />

              {/* Top-Left Floor Tag */}
              <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
                {officeSlides[currentSlide].tag}
              </div>

              {/* Left / Right Navigation Buttons */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous office photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-cyan-500/30 border border-white/15 hover:border-cyan-400 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer opacity-85 group-hover:opacity-100"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next office photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-cyan-500/30 border border-white/15 hover:border-cyan-400 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer opacity-85 group-hover:opacity-100"
              >
                <ChevronRight size={22} />
              </button>

              {/* Bottom Caption & Slide Indicators */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
                    {officeSlides[currentSlide].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1 flex items-center gap-1.5">
                    <MapPin size={14} className="text-cyan-400 shrink-0" />
                    {officeSlides[currentSlide].location}
                  </p>
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {officeSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentSlide
                          ? "w-8 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                          : "w-2.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 p-3 bg-[#080d1c]/90 border-t border-white/10">
              {officeSlides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`relative h-14 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === currentSlide
                      ? "border-cyan-400 scale-[1.01] shadow-[0_0_15px_rgba(34,211,238,0.35)]"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-colors">
            <h3 className="font-display text-5xl font-extrabold gradient-text">
              30+
            </h3>
            <p className="text-gray-400 mt-2.5 font-medium">
              Internship Batches
            </p>
          </div>

          <div className="glass rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-colors">
            <h3 className="font-display text-5xl font-extrabold gradient-text">
              100+
            </h3>
            <p className="text-gray-400 mt-2.5 font-medium">Client Projects</p>
          </div>

          <div className="glass rounded-3xl p-8 border border-white/10 hover:border-cyan-400/30 transition-colors">
            <h3 className="font-display text-5xl font-extrabold gradient-text">
              4+
            </h3>
            <p className="text-gray-400 mt-2.5 font-medium">
              Internship Domains
            </p>
          </div>
        </div>

        {/* Research Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
          mt-14
          glass
          border border-white/10
          rounded-[36px]
          p-8
          md:p-10
          max-w-5xl
          mx-auto
          "
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div
              className="
              w-20
              h-20
              rounded-3xl
              bg-gradient-to-r
              from-cyan-500
              to-purple-600
              flex
              items-center
              justify-center
              shrink-0
              shadow-lg
              "
            >
              <Briefcase size={38} />
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl font-bold text-white">
                Featured Core Research Internship
              </h3>

              <p className="text-gray-300 mt-2.5 leading-8">
                Work on Year 2038 Time Error and Leap Second Error projects and
                gain exposure to future-critical software engineering
                challenges.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="
          mt-14
          inline-flex
          items-center
          gap-3
          px-8
          py-4
          rounded-full
          bg-gradient-to-r
          from-indigo-600
          via-cyan-500
          to-purple-600
          font-bold
          shadow-[0_0_30px_rgba(34,211,238,0.25)]
          "
        >
          <Rocket size={20} />
          Become Industry Ready With Technical One
        </motion.div>
      </div>

      {/* ================= MODALS ================= */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            {/* MODAL 1: ACTIVE INTERNSHIP DETAILS */}
            {activeModal === "active-batch" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl rounded-3xl bg-[#0b1020] border border-cyan-400/30 p-6 md:p-8 shadow-2xl text-left relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    ● {activeBatchDetails.status}
                  </span>
                  <span className="font-code px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    {activeBatchDetails.batchCode}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white">
                  Active Internship Batch (Nov – Jan)
                </h3>

                <div className="grid sm:grid-cols-3 gap-3 mt-5 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-sm">
                  <div className="flex items-center gap-2.5 text-gray-300">
                    <Calendar size={16} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Batch Period</p>
                      <p className="font-semibold text-white">
                        {activeBatchDetails.startDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-300">
                    <Briefcase size={16} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Mode</p>
                      <p className="font-semibold text-white">
                        {activeBatchDetails.mode}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-300">
                    <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Duration</p>
                      <p className="font-semibold text-white">
                        {activeBatchDetails.duration}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  {activeBatchDetails.domains.map((dom, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-white">{dom.title}</h4>
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300">
                          {dom.seats}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                        {dom.tech}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                  <p className="text-xs text-gray-400">
                    Apply referencing{" "}
                    <span className="font-code text-cyan-300 font-semibold">
                      Job ID: {activeBatchDetails.jobId}
                    </span>{" "}
                    • Includes live tasks, GitHub portfolio &amp; certificate.
                  </p>
                  <a
                    href="#contact"
                    onClick={() => setActiveModal(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-all"
                  >
                    Enroll in Active Batch
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            )}

            {/* MODAL 2: ALUMNI PERFORMANCE & CERTIFICATE PORTAL */}
            {activeModal === "alumni-portal" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl rounded-3xl bg-[#0b1020] border border-purple-400/30 p-6 md:p-8 shadow-2xl text-left relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-400/30 mb-3">
                  <Search size={13} />
                  Alumni Verification Portal
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white">
                  Intern Performance &amp; Certificate Lookup
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  Select a Job ID below to view the intern roster, then click on
                  your name to inspect performance metrics and certificate
                  details.
                </p>

                {/* Step 1: Job ID Selector Tabs */}
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2.5">
                    1. Select Internship Job ID
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {pastInternshipRecords.map((batch) => {
                      const isSelected = batch.jobId === selectedJobId;
                      return (
                        <button
                          key={batch.jobId}
                          type="button"
                          onClick={() => {
                            setSelectedJobId(batch.jobId);
                            setSelectedIntern(null);
                          }}
                          className={`px-4 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                              : "bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/30"
                          }`}
                        >
                          <div className="font-code font-bold text-sm text-cyan-300">
                            {batch.jobId}
                          </div>
                          <div className="text-[11px] text-gray-400">
                            {batch.batchTitle}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2 & 3: Intern Name List + Performance & Certificate View */}
                <div className="grid md:grid-cols-12 gap-6 mt-6 pt-6 border-t border-white/10">
                  {/* Left: Interns List for Selected Job ID */}
                  <div className="md:col-span-5 space-y-2.5">
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">
                      2. Interns under {selectedJobId}
                    </p>
                    {currentBatchGroup?.interns.map((intern, idx) => {
                      const isActiveIntern =
                        selectedIntern?.certificateId === intern.certificateId;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedIntern(intern)}
                          className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isActiveIntern
                              ? "bg-purple-500/20 border-purple-400 text-white"
                              : "bg-white/[0.03] border-white/10 text-gray-300 hover:border-purple-400/40 hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <UserCheck
                              size={18}
                              className={
                                isActiveIntern
                                  ? "text-purple-300"
                                  : "text-gray-400"
                              }
                            />
                            <div>
                              <p className="font-bold text-sm text-white">
                                {intern.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                {intern.domain}
                              </p>
                            </div>
                          </div>
                          <ChevronRight
                            size={16}
                            className="text-gray-400 shrink-0"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Selected Intern's Performance & Certificate */}
                  <div className="md:col-span-7">
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">
                      3. Performance &amp; Certificate Record
                    </p>
                    {selectedIntern ? (
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-white/[0.05] to-purple-950/20 border border-purple-400/30 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3.5">
                          <div>
                            <h4 className="font-display text-xl font-extrabold text-white">
                              {selectedIntern.name}
                            </h4>
                            <p className="text-xs text-cyan-300 mt-0.5">
                              {selectedIntern.domain} •{" "}
                              {selectedIntern.duration}
                            </p>
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            {selectedIntern.grade}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                            <p className="text-xs text-gray-400">
                              Overall Score
                            </p>
                            <p className="font-display text-xl font-extrabold text-cyan-400">
                              {selectedIntern.score}
                            </p>
                          </div>
                          <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                            <p className="text-xs text-gray-400">
                              Sprint Attendance
                            </p>
                            <p className="font-display text-xl font-extrabold text-purple-300">
                              {selectedIntern.attendance}
                            </p>
                          </div>
                        </div>

                        <div className="text-sm space-y-1.5">
                          <p className="text-xs text-gray-400">
                            Capstone Project Completed:
                          </p>
                          <p className="text-gray-200 font-medium">
                            {selectedIntern.project}
                          </p>
                        </div>

                        {selectedIntern.placementNote && (
                          <div className="text-xs px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/20 text-cyan-200">
                            Outcome: {selectedIntern.placementNote}
                          </div>
                        )}

                        {/* Digital Certificate Verification Card */}
                        <div className="p-4 rounded-xl bg-black/40 border border-dashed border-cyan-400/40 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <FileCheck2
                              size={24}
                              className="text-emerald-400 shrink-0"
                            />
                            <div>
                              <p className="text-xs text-gray-400">
                                Verified Certificate ID
                              </p>
                              <p className="font-code text-sm font-bold text-white">
                                {selectedIntern.certificateId}
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/15 px-3 py-1.5 rounded-lg border border-emerald-400/30">
                            <CheckCircle2 size={14} />
                            Verified by Technical One
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full min-h-[220px] rounded-2xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col items-center justify-center p-6 text-center text-gray-400">
                        <Award size={32} className="text-purple-400/60 mb-2" />
                        <p className="text-sm font-medium text-gray-300">
                          Click an intern&apos;s name on the left
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Their evaluation score, project details, and verified
                          certificate will appear here.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}