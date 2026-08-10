"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/nav";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed left-1/2 top-[18px] z-[900] w-[92%] max-w-[1080px] -translate-x-1/2 rounded-full border border-border px-6 py-3.5 backdrop-blur-2xl transition-all duration-300",
        scrolled ? "bg-bg/75 py-2.5" : "bg-bg/35"
      )}
    >
      <div className="flex items-center justify-between">
        <a href="#hero" className="font-display text-lg font-bold">
          SUR<span className="text-accent">YA</span> T SHAJI.
        </a>

        <ul className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-muted transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          data-magnetic
          className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-bg md:inline-flex"
        >
          Let&apos;s Talk
        </a>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-muted hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-white px-5 py-2.5 text-center text-sm font-semibold text-bg"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </nav>
  );
}
