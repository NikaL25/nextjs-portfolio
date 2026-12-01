import React from "react";
import {
  CodeBracketSquareIcon,
  CircleStackIcon,
  SparklesIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import { personalInfo } from "../data/portfolioData";

const keyStrengths = [
  {
    icon: CodeBracketSquareIcon,
    title: "Full-Stack Web & Mobile",
    description:
      "Practical experience developing web frontends with React, TypeScript, Next.js, and Vue.js, alongside cross-platform mobile apps using React Native CLI.",
    iconColor: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    borderHover: "hover:border-cyan-400/40",
  },
  {
    icon: CircleStackIcon,
    title: "REST APIs & Databases",
    description:
      "Designing and maintaining backend services with FastAPI, Django, DRF, Flask, Express.js, and NestJS backed by PostgreSQL, MongoDB, and Alembic/Prisma migrations.",
    iconColor: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    borderHover: "hover:border-indigo-400/40",
  },
  {
    icon: SparklesIcon,
    title: "AI Agents & RAG Systems",
    description:
      "Building Retrieval-Augmented Generation (RAG) workflows, LLM integrations, and query-processing pipelines using LangChain and Langflow.",
    iconColor: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    borderHover: "hover:border-emerald-400/40",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-10 sm:mb-12">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-3 py-1 rounded-full mb-3">
          01 / Profile
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Main Narrative */}
        <div className="lg:col-span-7 space-y-4 text-slate-300 text-base sm:text-[17px] leading-relaxed">
          {personalInfo.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Highlights & Languages Sidebar */}
        <div className="lg:col-span-5 space-y-4">
          {keyStrengths.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`p-5 rounded-xl bg-slate-900/75 border border-slate-800/90 ${item.borderHover} hover:bg-slate-900 transition-all duration-200 shadow-sm`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`p-2.5 rounded-lg border shrink-0 mt-0.5 ${item.iconColor}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-100 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Verified Languages Card */}
          <div className="p-5 rounded-xl bg-slate-900/75 border border-slate-800/90">
            <div className="flex items-center gap-2.5 mb-3">
              <GlobeAltIcon className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider font-mono">
                Languages
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {personalInfo.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/70 text-center"
                >
                  <p className="text-sm font-medium text-slate-200">
                    {lang.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
