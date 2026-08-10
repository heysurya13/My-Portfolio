"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { contactInfo } from "@/data/misc";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    message: "",
    contact: "",
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          emailOrPhone: form.contact,
          message: form.message,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Unable to send message.");
      }

      setSent(true);
      setForm({ name: "", message: "", contact: "" });
      setTimeout(() => setSent(false), 2200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Get In Touch</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">
            Let&apos;s build something worth shipping.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <Reveal>
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white/[0.02] text-accent">
                <Mail size={18} />
              </div>
              <div>
                <h4 className="mb-1 text-xs uppercase tracking-wider text-muted">Email</h4>
                <p className="font-medium">{contactInfo.email}</p>
              </div>
            </div>
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white/[0.02] text-accent">
                <Phone size={18} />
              </div>
              <div>
                <h4 className="mb-1 text-xs uppercase tracking-wider text-muted">Phone</h4>
                <p className="font-medium">{contactInfo.phone}</p>
              </div>
            </div>
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-white/[0.02] text-accent">
                <MapPin size={18} />
              </div>
              <div>
                <h4 className="mb-1 text-xs uppercase tracking-wider text-muted">Location</h4>
                <p className="font-medium">{contactInfo.location}</p>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <a
                href="https://github.com/heysurya13"
                target="_blank"
                rel="noreferrer"
                data-magnetic
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/[0.02] text-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/surya-t-shaji-3b21652b0/"
                target="_blank"
                rel="noreferrer"
                data-magnetic
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/[0.02] text-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit}>
              <div className="mb-5">
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-white/[0.02] px-4.5 py-3.5 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div className="mb-5">
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                  Message
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="min-h-[120px] w-full resize-y rounded-xl border border-border bg-white/[0.02] px-4.5 py-3.5 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div className="mb-5">
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                  Email or Phone
                </label>
                <input
                  type="text"
                  required
                  value={form.contact}
                  onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
                  placeholder="your@email.com or +91 98765 43210"
                  className="w-full rounded-xl border border-border bg-white/[0.02] px-4.5 py-3.5 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              {error ? (
                <p className="mb-4 text-sm text-red-400">{error}</p>
              ) : null}
              <button
                type="submit"
                data-magnetic
                disabled={loading}
                className="group flex items-center gap-2.5 rounded-full bg-gradient-primary px-8 py-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? "Sending..." : sent ? "Sent ✓" : "Send Message"}</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
      {sent ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8">
          <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-950/95 p-8 text-center shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-2 ring-emerald-500/30">
              <ArrowRight size={24} className="rotate-45" />
            </div>
            <h3 className="mb-2 text-2xl font-semibold text-white">Message Sent</h3>
            <p className="text-sm leading-6 text-slate-300">
              Thank you for reaching out. Your message has been delivered and I will reply soon.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
