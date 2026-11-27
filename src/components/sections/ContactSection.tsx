"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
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
        setFeedback("Message sent successfully! Dinesh will reply shortly.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      } catch {
        setStatus("error");
        setFeedback("Could not reach endpoint. Opening your email client as backup...");
      }
    }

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
    <section id="contact" className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Start a Conversation"
          title="Recruiter &"
          highlight="Collaboration Pass"
          subtitle="Available for internships, graduate Embedded Systems & Hardware Engineering roles, IoT prototyping, and E-Mobility engineering discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Subscription-Style Card */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 prime-panel rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white">Direct Channels</h3>
              <span className="inline-flex items-center gap-1 rounded bg-[#00A8E1]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#66D1F5]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Open to Work
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0F171E] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B2530] text-[#00A8E1]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase text-[#8197A4]">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-[#00A8E1]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-[#1B2530] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00A8E1]"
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

            <div className="space-y-3">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0F171E] p-3.5 transition hover:border-[#00A8E1]/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B2530] text-[#00A8E1]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#8197A4]">
                    Phone
                  </span>
                  <span className="block text-sm font-medium text-white">{PROFILE.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0F171E] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B2530] text-[#00A8E1]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#8197A4]">
                    Location
                  </span>
                  <span className="block text-sm font-medium text-white">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-xs font-semibold text-white transition hover:border-[#00A8E1]"
              >
                <Linkedin className="h-4 w-4 text-[#00A8E1]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-xs font-semibold text-white transition hover:border-[#00A8E1]"
              >
                <Github className="h-4 w-4 text-[#00A8E1]" />
                GitHub
              </a>
            </div>

            <MagneticButton
              href={PROFILE.resumePath}
              download="Dinesh_Karthick_D_Resume.pdf"
              variant="primary"
              className="w-full"
            >
              <Download className="h-4 w-4" />
              Download Official Resume (PDF)
            </MagneticButton>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 prime-panel rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-display text-lg font-bold text-white mb-1">
              Send a Direct Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-[#99B0BE] mb-6">
              Share internship details, interview availability, or engineering project questions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#99B0BE] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00A8E1] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#99B0BE] mb-1.5"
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
                    className="w-full rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00A8E1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#99B0BE] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Embedded Systems Internship / Graduate Role"
                  className="w-full rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00A8E1] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#99B0BE] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, interview schedule, or hardware project notes..."
                  className="w-full rounded-lg border border-white/15 bg-[#0F171E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00A8E1] focus:outline-none resize-y"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm ${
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
                  variant="primary"
                  disabled={status === "sending"}
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
