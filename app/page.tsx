"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Timeline />
            <Skills />
            <Projects />
            <Services />
            <Testimonials />
            <TechStack />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
