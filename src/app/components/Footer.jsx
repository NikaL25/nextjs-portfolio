import React from "react";
import Link from "next/link";
import { personalInfo } from "../data/portfolioData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#090F1D]/90 text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 font-mono text-xs font-bold text-white shadow-sm">
            NL
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-100">
              {personalInfo.name}
            </p>
            <p className="text-xs text-slate-400">
              {personalInfo.title} • {personalInfo.location}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium"
        >
          <Link href="#about" className="hover:text-cyan-300 transition-colors">
            About
          </Link>
          <Link
            href="#experience"
            className="hover:text-cyan-300 transition-colors"
          >
            Experience
          </Link>
          <Link
            href="#skills"
            className="hover:text-cyan-300 transition-colors"
          >
            Skills
          </Link>
          <Link
            href="#projects"
            className="hover:text-cyan-300 transition-colors"
          >
            Projects
          </Link>
          <Link
            href="#education"
            className="hover:text-cyan-300 transition-colors"
          >
            Education
          </Link>
          <Link href="#cv" className="hover:text-cyan-300 transition-colors">
            CV
          </Link>
          <Link
            href="#contact"
            className="hover:text-cyan-300 transition-colors"
          >
            Contact
          </Link>
        </nav>

        <p className="text-xs text-slate-500">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
