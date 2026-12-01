import React from "react";
import {
  BriefcaseIcon,
  CalendarIcon,
  MapPinIcon,
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import { workExperience } from "../data/portfolioData";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-12">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-300 bg-indigo-500/10 border border-indigo-400/20 px-3 py-1 rounded-full mb-3">
          02 / Career
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
          Work Experience
        </h2>
        <p className="text-slate-400 text-base mt-2 max-w-2xl">
          Professional experience across Python backend development, RAG agent
          engineering, React Native mobile applications, and terminal UI
          configuration systems.
        </p>
      </div>

      {/* Vertical Gradient Timeline */}
      <div className="relative pl-6 sm:pl-9 space-y-8 before:content-[''] before:absolute before:left-0 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-indigo-500 before:via-sky-500/60 before:to-slate-800">
        {workExperience.map((job) => (
          <article
            key={job.id}
            className="relative group rounded-2xl bg-slate-900/75 border border-slate-800/90 hover:border-indigo-500/40 p-6 sm:p-7 transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-indigo-950/30"
          >
            {/* Timeline Node Dot */}
            <span
              className="absolute -left-[31px] sm:-left-[43px] top-7 h-3.5 w-3.5 rounded-full bg-[#0B1120] border-2 border-indigo-400 ring-4 ring-indigo-500/15 group-hover:border-cyan-300 group-hover:scale-110 transition-all"
              aria-hidden="true"
            />

            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-800/80">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-bold text-slate-50 group-hover:text-indigo-200 transition-colors">
                    {job.position}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm">
                  {job.website ? (
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <BriefcaseIcon className="w-4 h-4" />
                      <span>{job.company}</span>
                      <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
                      <BriefcaseIcon className="w-4 h-4" />
                      <span>{job.company}</span>
                    </span>
                  )}

                  {job.certificate && (
                    <a
                      href={job.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                    >
                      <CheckBadgeIcon className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                      <ArrowTopRightOnSquareIcon className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Meta: Period & Location */}
              <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono text-slate-400 shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/70 text-slate-200">
                  <CalendarIcon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{job.period}</span>
                </span>
                {job.location && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-slate-400">
                    <MapPinIcon className="w-3.5 h-3.5 text-slate-500" />
                    <span>{job.location}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Summary & Responsibilities */}
            <div className="mt-5">
              <p className="text-sm sm:text-base text-slate-200/95 mb-4 leading-relaxed">
                {job.summary}
              </p>

              <ul className="space-y-2 text-sm text-slate-400">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-slate-300/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies Used */}
            <div className="mt-6 pt-4 border-t border-slate-800/70 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 mr-1">
                Technologies:
              </span>
              {job.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-400/20 text-xs font-mono text-indigo-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
