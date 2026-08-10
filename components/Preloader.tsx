"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticleCanvas from "@/components/Hero/ParticleCanvas";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPct((prev) => {
        const next = Math.min(prev + Math.random() * 14 + 4, 100);
        if (next >= 100 && !doneRef.current) {
          doneRef.current = true;
          clearInterval(interval);
          setTimeout(() => setVisible(false), 350);
        }
        return next;
      });
    }, 220);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-7 bg-[radial-gradient(ellipse_at_50%_30%,#0b1030_0%,#050816_70%)]"
        >
          <div className="absolute inset-0 opacity-50">
            <ParticleCanvas count={50} links={false} />
          </div>
          <div
            className="z-10 bg-gradient-primary bg-[length:200%_100%] bg-clip-text font-display text-5xl font-extrabold tracking-tight text-transparent animate-shine"
            style={{
              backgroundImage:
                "linear-gradient(120deg,#fff,#06B6D4,#9333EA)",
            }}
          >
            SURYA T SHAJI
          </div>
          <div className="z-10 w-[min(320px,70vw)]">
            <div className="h-[3px] overflow-hidden rounded-full bg-muted/15">
              <div
                className="h-full rounded-full bg-gradient-primary transition-[width] duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2.5 flex justify-between font-mono text-xs tracking-wide text-muted">
              <span>{Math.floor(pct)}%</span>
              <span>Loading</span>
            </div>
          </div>
          <div className="z-10 font-mono text-xs uppercase tracking-[0.15em] text-muted">
            Building Experience...
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
