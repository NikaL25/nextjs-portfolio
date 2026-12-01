"use client";
import React, { useState } from "react";
import {
  DocumentTextIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import { personalInfo } from "../data/portfolioData";

const CVSection = () => {
  const [showViewer, setShowViewer] = useState(true);

  return (
    <section
      id="cv"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-300 bg-indigo-500/10 border border-indigo-400/20 px-3 py-1 rounded-full mb-3">
          06 / Resume
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
              Curriculum Vitae
            </h2>
            <p className="text-slate-400 text-base mt-2 max-w-2xl">
              View my complete CV directly inside the browser below or download
              a copy as a PDF document.
            </p>
          </div>

          {/* Primary Action Buttons: View CV & Download CV */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowViewer((prev) => !prev)}
              aria-expanded={showViewer}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-sm font-medium text-slate-100 border border-slate-700/80 hover:border-indigo-400/50 transition-all duration-200"
            >
              {showViewer ? (
                <>
                  <EyeSlashIcon className="w-4 h-4 text-cyan-400" />
                  <span>Hide Preview</span>
                </>
              ) : (
                <>
                  <EyeIcon className="w-4 h-4 text-cyan-400" />
                  <span>View CV</span>
                </>
              )}
            </button>

            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-sm font-medium text-slate-200 hover:text-white border border-slate-700/80 hover:border-slate-600 transition-all duration-200"
            >
              <DocumentTextIcon className="w-4 h-4 text-indigo-400" />
              <span>View CV in Full Tab</span>
              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-slate-400" />
            </a>

            <a
              href={personalInfo.cvPath}
              download="Nika_Lomiashvili_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-sm font-medium text-white transition-all duration-200 shadow-md shadow-indigo-500/20"
            >
              <ArrowDownTrayIcon className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>

      {/* Embedded PDF Viewer Container */}
      {showViewer && (
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 overflow-hidden shadow-xl shadow-slate-950/40">
          {/* Viewer Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <DocumentTextIcon className="w-4 h-4 text-cyan-400" />
              <span>Nika_Lomiashvili_CV.pdf</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <a
                href={personalInfo.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                <span>Open in new tab</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={personalInfo.cvPath}
                download="Nika_Lomiashvili_CV.pdf"
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-white font-medium transition-colors"
              >
                <ArrowDownTrayIcon className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Embedded PDF iframe */}
          <div className="w-full h-[540px] sm:h-[720px] lg:h-[840px] bg-slate-950">
            <iframe
              src={`${personalInfo.cvPath}#view=FitH`}
              title="Nika Lomiashvili CV PDF Preview"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default CVSection;
