"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/misc";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mx-auto mb-4 justify-center">Kind Words</div>
        <Reveal>
          <h2 className="mb-4 text-center font-display text-h2 font-bold tracking-tight">
            Testimonials
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-2xl">
          <div className="relative min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="glass flex flex-col items-center justify-center rounded-3xl border border-border p-12 text-center"
              >
                <div className="mb-5 tracking-[4px] text-accent">★★★★★</div>
                <p className="mb-6 font-display text-xl font-medium leading-relaxed">
                  &ldquo;{testimonials[index].quote}&rdquo;
                </p>
                <div className="font-mono text-sm text-muted">
                  — {testimonials[index].author}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-7 flex justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  i === index ? "scale-125 bg-accent" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
