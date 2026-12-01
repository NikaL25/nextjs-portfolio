import React from "react";
import {
  AcademicCapIcon,
  CheckBadgeIcon,
  ArrowTopRightOnSquareIcon,
  CalendarIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { educationData, certificationsData } from "../data/portfolioData";

const EducationSection = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-12">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-300 bg-violet-500/10 border border-violet-400/20 px-3 py-1 rounded-full mb-3">
          05 / Credentials
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
          Education &amp; Certifications
        </h2>
        <p className="text-slate-400 text-base mt-2 max-w-2xl">
          Academic background in Computer Science and verified certificates from
          intensive engineering and test automation programs.
        </p>
      </div>

      {/* University Education */}
      <div className="mb-10">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
          <AcademicCapIcon className="w-4 h-4 text-indigo-400" />
          <span>Academic Education</span>
        </h3>

        <div className="space-y-4">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl bg-slate-900/75 border border-slate-800/90 hover:border-indigo-500/40 p-6 sm:p-7 transition-all duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-block text-xs font-mono text-indigo-300 bg-indigo-500/15 border border-indigo-400/25 px-2.5 py-0.5 rounded-full mb-2">
                    {edu.type}
                  </span>
                  <h4 className="text-xl font-bold text-slate-50">
                    {edu.program}
                  </h4>
                  <p className="text-base text-cyan-300 font-medium mt-0.5">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/70 text-slate-200">
                    <CalendarIcon className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPinIcon className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-300/90 mt-4 leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Courses & Verified Certificates */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
          <CheckBadgeIcon className="w-4 h-4 text-emerald-400" />
          <span>Courses, Training &amp; Verified Certificates</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-slate-900/75 border border-slate-800/90 hover:border-emerald-500/35 p-6 transition-all duration-200 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs font-mono text-emerald-300 font-semibold uppercase tracking-wider">
                      {cert.institution}
                    </span>
                    <h4 className="text-lg font-bold text-slate-50 mt-0.5">
                      {cert.title}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/70 text-xs font-mono text-slate-200 shrink-0">
                    {cert.period}
                  </span>
                </div>

                <p className="text-sm text-slate-300/90 leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md bg-slate-800/70 border border-slate-700/70 text-xs font-mono text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/70 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">
                  {cert.location}
                </span>
                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 text-xs font-medium text-emerald-200 hover:text-white border border-emerald-400/30 hover:border-emerald-400 transition-all duration-200"
                  >
                    <CheckBadgeIcon className="w-4 h-4" />
                    <span>Open Certificate</span>
                    <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
