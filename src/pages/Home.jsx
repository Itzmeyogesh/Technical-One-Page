import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MetricStrip from "../components/MetricStrip";

import Clients from "../sections/Clients";
import Internships from "../sections/Internships";
import Timeline from "../sections/Timeline";
import Projects from "../sections/Projects";
import DataHead from "../sections/DataHead";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";

import Footer from "../components/Footer";

export default function Home() {
  const [selectedTrack, setSelectedTrack] = useState("");

  const applyForTrack = (trackTitle) => {
    setSelectedTrack(trackTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-grid min-h-screen text-white">
      <Navbar />

      <main id="main-content">
        <Hero />

        <MetricStrip />

        <Clients />

        <Internships onApplyTrack={applyForTrack} />

        <Timeline />

        <Projects />

        <DataHead />

        <Testimonials />

        <Contact selectedTrack={selectedTrack} />
      </main>

      <Footer />
    </div>
  );
}