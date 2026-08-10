"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ParticleCanvas from "./ParticleCanvas";

// R3F touches the DOM/WebGL context — load client-only, no SSR.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-32"
    >
      {/* 3D floating objects */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Particle field */}
      <div className="absolute inset-0 z-[1]">
        <ParticleCanvas count={80} links />
      </div>

      {/* Blur blobs */}
      <div className="absolute -left-32 -top-24 h-[480px] w-[480px] rounded-full bg-primary opacity-45 blur-[90px]" />
      <div className="absolute -bottom-20 -right-24 h-[400px] w-[400px] rounded-full bg-secondary opacity-45 blur-[90px]" />
      <div className="grid-lines absolute inset-0" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-[2] mx-auto w-[92%] max-w-6xl text-center"
      >
        <motion.p variants={item} className="mb-3 font-mono text-base text-muted">
          Hello, I&apos;m
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display text-h1 font-extrabold leading-[0.98] tracking-tight"
        >
          SUR<span className="text-gradient">YA T SHAJI</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-5 font-display text-h3 font-medium text-muted"
        >
          <b className="font-semibold text-white">Creative Developer</b> &amp; AI Enthusiast
        </motion.p>
        <motion.div variants={item} className="mt-11 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            data-magnetic
            className="rounded-full bg-gradient-primary px-8 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Explore Work
          </a>
          <a
            href="/resume.pdf"
            data-magnetic
            className="rounded-full border border-border bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-9 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs tracking-[0.15em] text-muted">
        <span>SCROLL</span>
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
