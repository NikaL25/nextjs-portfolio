"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import {
  Bars3Icon,
  XMarkIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import MenuOverlay from "./MenuOverlay";
import { personalInfo } from "../data/portfolioData";

const navLinks = [
  { title: "Home", path: "#home" },
  { title: "About", path: "#about" },
  { title: "Experience", path: "#experience" },
  { title: "Skills", path: "#skills" },
  { title: "Projects", path: "#projects" },
  { title: "Education", path: "#education" },
  { title: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B1120]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-slate-950/30"
          : "bg-[#0B1120]/50 backdrop-blur-md border-b border-slate-800/30"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <Link
          href="#home"
          className="flex items-center gap-2.5 text-slate-100 font-semibold tracking-tight text-base sm:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 font-mono text-xs font-bold text-white shadow-sm shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            NL
          </span>
          <span className="group-hover:text-white transition-colors">
            {personalInfo.name}
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
          <ul className="flex items-center gap-0.5 lg:gap-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink href={link.path} title={link.title} />
              </li>
            ))}
          </ul>
          <div className="ml-2 pl-3 border-l border-slate-800">
            <Link
              href="#cv"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-indigo-200 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 hover:border-indigo-400/60 rounded-lg transition-all duration-200"
            >
              <DocumentTextIcon className="h-3.5 w-3.5 text-cyan-300" />
              <span>CV</span>
            </Link>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="block md:hidden">
          <button
            type="button"
            aria-label={
              navbarOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={navbarOpen}
            onClick={() => setNavbarOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:text-white hover:border-indigo-400/50 transition-colors"
          >
            {navbarOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {navbarOpen && (
        <MenuOverlay links={navLinks} onClose={() => setNavbarOpen(false)} />
      )}
    </header>
  );
};

export default Navbar;
