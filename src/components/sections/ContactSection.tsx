"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    if (PROFILE.formspreeEndpoint) {
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error("Failed to send");
        setStatus("sent");
        setFeedback("Message transmitted successfully! Dinesh will respond shortly.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      } catch {
        setStatus("error");
        setFeedback("Could not reach form endpoint. Opening your email client as backup...");
      }
    }

    // Direct mailto fallback when Formspree endpoint isn't configured
    const mailSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus("sent");
    setFeedback(
      `Prepared email draft to ${PROFILE.email}. You can also copy the email address directly.`
    );
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 // Connect & Collaborate"
          title="Let's Engineer"
          highlight="Together"
          subtitle="Open to internships, entry-level Embedded Systems & Hardware Engineering roles, IoT collaborations, and E-Mobility technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Resume Card */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-cyan-400/20 space-y-5">
              <h3 className="font-display text-lg font-bold text-white">
                Direct Communication Channels
              </h3>

              {/* Email with Copy */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-mono text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 transition hover:border-blue-400/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      Phone
                    </span>
                    <span className="block text-sm font-medium text-white">{PROFILE.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      Location
                    </span>
                    <span className="block text-sm font-medium text-white">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-3 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/20 hover:border-blue-300"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-purple-400/30 bg-purple-500/10 px-4 py-3 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/20 hover:border-purple-300"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>

              {/* Resume Download */}
              <div className="pt-2">
                <MagneticButton
                  href={PROFILE.resumePath}
                  download="Dinesh_Karthick_D_Resume.pdf"
                  variant="primary"
                  className="w-full"
                >
                  <Download className="h-4 w-4" />
                  Download Official Resume (PDF)
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-400/20"
          >
            <h3 className="font-display text-lg font-bold text-white mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Recruiters and engineering leads can reach out directly regarding internships,
              graduate roles, or hardware project discussions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter / Engineer Name"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Embedded Systems Internship / Hardware Role"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, interview schedule, or collaboration ideas..."
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none resize-y"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`rounded-xl border px-4 py-2.5 text-xs sm:text-sm ${
                    status === "error"
                      ? "border-red-400/40 bg-red-500/10 text-red-200"
                      : "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <div className="pt-1">
                <MagneticButton
                  type="submit"
                  variant="secondary"
                  disabled={status === "sending"}
                >
                  <Send className="h-4 w-4 text-cyan-300" />
                  {status === "sending" ? "Transmitting..." : "Transmit Message"}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
