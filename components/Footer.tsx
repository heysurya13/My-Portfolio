import { navLinks } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-20 pb-8">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="flex flex-wrap justify-between gap-12 pb-14">
          <div className="max-w-[340px]">
            <div className="font-display text-3xl font-bold">
              SUR<span className="text-accent">YA</span> T SHAJI.
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-muted">
              Creative developer building thoughtful, motion-rich products at the edge of
              design and AI.
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
                Navigate
              </h4>
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="mb-2.5 block text-sm text-muted transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
                Social
              </h4>
              <a
                href="https://github.com/heysurya13"
                target="_blank"
                rel="noreferrer"
                className="mb-2.5 block text-sm text-muted hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/surya-t-shaji-3b21652b0/"
                target="_blank"
                rel="noreferrer"
                className="mb-2.5 block text-sm text-muted hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="h-px animate-shine bg-gradient-to-r from-transparent via-accent to-transparent bg-[length:200%_100%]" />

        <div className="flex flex-wrap justify-between gap-2.5 pt-6 text-sm text-muted">
          <span>© 2026 Surya T Shaji. All rights reserved.</span>
          <span>Designed &amp; built with intent.</span>
        </div>
      </div>
    </footer>
  );
}
