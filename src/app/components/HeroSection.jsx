"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  DocumentTextIcon,
  MapPinIcon,
  CommandLineIcon,
  ServerStackIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { personalInfo } from "../data/portfolioData";

const coreDomains = [
  {
    icon: ServerStackIcon,
    label: "Backend & REST APIs",
    tech: "Python, FastAPI, Django, DRF, Flask, NestJS, Express.js",
    iconStyle: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    hoverStyle: "hover:border-indigo-400/40",
  },
  {
    icon: CommandLineIcon,
    label: "Frontend Web",
    tech: "React, TypeScript, Next.js, Vue.js, Redux, Tailwind CSS",
    iconStyle: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    hoverStyle: "hover:border-cyan-400/40",
  },
  {
    icon: DevicePhoneMobileIcon,
    label: "Mobile Engineering",
    tech: "React Native CLI, Expo, Native Modules, REST Integration",
    iconStyle: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    hoverStyle: "hover:border-violet-400/40",
  },
  {
    icon: CpuChipIcon,
    label: "AI Agents & RAG",
    tech: "LangChain, Langflow, LLMs, RAG Pipelines, PostgreSQL, MongoDB",
    iconStyle: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    hoverStyle: "hover:border-emerald-400/40",
  },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-slate-800/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column: primary introduction & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/25 text-xs font-mono text-slate-300 mb-6 shadow-sm">
            <MapPinIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>{personalInfo.location}</span>
            <span className="text-slate-600">•</span>
            <span className="text-indigo-300 font-medium">
              {personalInfo.title}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50 leading-[1.12] mb-3">
            {personalInfo.name}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent mb-5">
            {personalInfo.title}
          </p>

          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mb-8">
            I build full-stack web and mobile applications with{" "}
            <span className="text-slate-100 font-medium">
              Python, React, and React Native
            </span>
            . My work spans designing REST APIs with{" "}
            <span className="text-slate-100 font-medium">
              FastAPI, Django, and NestJS
            </span>
            , working with{" "}
            <span className="text-slate-100 font-medium">
              PostgreSQL and MongoDB
            </span>
            , and developing{" "}
            <span className="text-slate-100 font-medium">
              LLM-driven RAG agents
            </span>{" "}
            using LangChain and Langflow.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>

            <Link
              href="#cv"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-indigo-400/50 font-medium text-sm transition-all duration-200"
            >
              <DocumentTextIcon className="w-4 h-4 text-cyan-400" />
              <span>View CV</span>
            </Link>

            <a
              href={personalInfo.cvPath}
              download="Nika_Lomiashvili_CV.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/90 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 font-medium text-sm transition-all duration-200"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-indigo-400" />
              <span>Download CV</span>
            </a>
          </div>

          {/* External verified profile links */}
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-800/70 text-sm text-slate-400">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors py-1"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>

            <span className="text-slate-700">•</span>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-indigo-300 transition-colors py-1"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <span className="text-slate-700">•</span>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 hover:text-slate-100 transition-colors py-1 font-mono text-xs sm:text-sm"
            >
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right column: Technical focus & engineering profile panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl bg-slate-900/75 backdrop-blur-md border border-slate-800/90 overflow-hidden shadow-xl shadow-slate-950/50">
            {/* Terminal/Panel Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/95 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                engineering-focus.ts
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
                Full-Stack
              </span>
            </div>

            {/* Domain Stack Cards */}
            <div className="p-5 space-y-3">
              {coreDomains.map((domain) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={domain.label}
                    className={`p-3.5 rounded-xl bg-slate-800/40 border border-slate-800/90 ${domain.hoverStyle} hover:bg-slate-800/65 transition-all duration-200`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`p-2 rounded-lg border shrink-0 mt-0.5 ${domain.iconStyle}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-slate-100">
                          {domain.label}
                        </h2>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {domain.tech}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
