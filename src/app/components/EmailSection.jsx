"use client";
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  EnvelopeIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import { personalInfo } from "../data/portfolioData";

const EmailSection = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    const formData = new FormData(formRef.current);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_vqw40gf";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_ug2b3s8";
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "8QSEc118eZ90s96_H";

    emailjs
      .send(
        serviceId,
        templateId,
        {
          name,
          from_name: name,
          email,
          from_email: email,
          reply_to: email,
          message,
        },
        publicKey
      )
      .then(
        () => {
          setStatus("success");
          formRef.current?.reset();
        },
        (error) => {
          console.error("EmailJS error:", error);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="py-16 sm:py-24 scroll-mt-16">
      <div className="mb-12">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-3 py-1 rounded-full mb-3">
          07 / Contact
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
          Get in Touch
        </h2>
        <p className="text-slate-400 text-base mt-2 max-w-2xl">
          Feel free to reach out for software engineering roles, backend or
          full-stack collaboration, or technical questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Verified Contact Info & Profiles */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/75 border border-slate-800/90 space-y-5 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-50 mb-1">
                Direct Contact Information
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                My inbox is always open. You can send me an email directly or
                connect with me on GitHub and LinkedIn.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70 hover:border-indigo-400/50 hover:bg-slate-800 transition-all group"
              >
                <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                  <EnvelopeIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-slate-400">
                    Email
                  </span>
                  <span className="block text-sm font-medium text-slate-200 group-hover:text-white truncate">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  <MapPinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-slate-400">
                    Location
                  </span>
                  <span className="block text-sm font-medium text-slate-200">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3.5 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70 hover:border-cyan-400/50 hover:bg-slate-800 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">
                      GitHub
                    </span>
                    <span className="block text-sm font-medium text-slate-200 group-hover:text-white">
                      github.com/NikaL25
                    </span>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-300" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3.5 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/70 hover:border-sky-400/50 hover:bg-slate-800 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300">
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">
                      LinkedIn
                    </span>
                    <span className="block text-sm font-medium text-slate-200 group-hover:text-white">
                      Nika Lomiashvili
                    </span>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-sky-300" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="p-6 sm:p-8 rounded-2xl bg-slate-900/75 border border-slate-800/90 space-y-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-slate-50">Send a Message</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/70 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="john@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/70 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Hello Nika, I'd like to discuss a software engineering opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-slate-800/70 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-y"
              />
            </div>

            {status === "success" && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-sm text-emerald-200">
                <CheckCircleIcon className="w-5 h-5 shrink-0 text-emerald-400" />
                <span>Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-sm text-rose-200">
                <ExclamationCircleIcon className="w-5 h-5 shrink-0 text-rose-400" />
                <span>
                  Could not send message via form. Please email directly at{" "}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="underline font-medium"
                  >
                    {personalInfo.email}
                  </a>
                  .
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 disabled:opacity-60 text-sm font-medium text-white transition-all duration-200 shadow-lg shadow-indigo-500/20"
            >
              <PaperAirplaneIcon className="w-4 h-4" />
              <span>
                {status === "sending" ? "Sending Message..." : "Send Message"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;
