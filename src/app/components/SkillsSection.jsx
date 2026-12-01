import React from "react";
import {
  CommandLineIcon,
  ServerIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { skillCategories } from "../data/portfolioData";

const categoryStyles = {
  frontend: {
    icon: CommandLineIcon,
    iconBox: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    dot: "bg-cyan-400",
    cardHover: "hover:border-cyan-400/40",
    pillHover: "hover:border-cyan-400/50 hover:text-cyan-100",
  },
  backend: {
    icon: ServerIcon,
    iconBox: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    dot: "bg-indigo-400",
    cardHover: "hover:border-indigo-400/40",
    pillHover: "hover:border-indigo-400/50 hover:text-indigo-100",
  },
  databases: {
    icon: CircleStackIcon,
    iconBox: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    dot: "bg-emerald-400",
    cardHover: "hover:border-emerald-400/40",
    pillHover: "hover:border-emerald-400/50 hover:text-emerald-100",
  },
  "tools-ai": {
    icon: WrenchScrewdriverIcon,
    iconBox: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    dot: "bg-violet-400",
    cardHover: "hover:border-violet-400/40",
    pillHover: "hover:border-violet-400/50 hover:text-violet-100",
  },
};

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-12">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-3 py-1 rounded-full mb-3">
          03 / Stack
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
          Technical Skills
        </h2>
        <p className="text-slate-400 text-base mt-2 max-w-2xl">
          Technologies and tools verified through my professional work
          experience, technical training programs, and software repositories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category) => {
          const style = categoryStyles[category.id] || categoryStyles.frontend;
          const Icon = style.icon;
          return (
            <div
              key={category.id}
              className={`rounded-2xl bg-slate-900/75 border border-slate-800/90 ${style.cardHover} p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between shadow-sm`}
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2.5 rounded-xl border ${style.iconBox}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-50">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/70 border border-slate-700/70 ${style.pillHover} text-sm font-medium text-slate-200 transition-all duration-150`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
