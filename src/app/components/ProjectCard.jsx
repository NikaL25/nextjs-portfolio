"use client";
import React from "react";
import Image from "next/image";
import {
  InformationCircleIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

const categoryBadgeStyles = {
  "Full-Stack":
    "bg-indigo-500/20 text-indigo-200 border-indigo-400/35",
  Frontend:
    "bg-cyan-500/20 text-cyan-200 border-cyan-400/35",
  "Backend API":
    "bg-emerald-500/20 text-emerald-200 border-emerald-400/35",
  "Landing Pages":
    "bg-violet-500/20 text-violet-200 border-violet-400/35",
};

const ProjectCard = ({ project, onOpenDetails }) => {
  const handleDetailsClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onOpenDetails(project);
  };

  const handleExternalLinkClick = (e) => {
    e.stopPropagation();
  };

  const badgeStyle =
    categoryBadgeStyles[project.category] ||
    "bg-slate-800/90 text-slate-200 border-slate-700";

  return (
    <article className="group h-full flex flex-col rounded-2xl bg-slate-900/80 border border-slate-800/90 hover:border-indigo-500/45 overflow-hidden transition-all duration-200 hover:-translate-y-1 shadow-md shadow-slate-950/30 hover:shadow-xl hover:shadow-indigo-950/30">
      {/* Image / Visual Header */}
      <div className="relative aspect-[16/10] w-full bg-slate-950 border-b border-slate-800/80 overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category} project preview`}
          width={800}
          height={500}
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
        />

        {/* Subtle bottom gradient for polish */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/70 to-transparent"
          aria-hidden="true"
        />

        {/* Category Badge (Top-Left) */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className={`px-2.5 py-1 rounded-lg backdrop-blur-md border text-[11px] font-mono font-semibold shadow-sm ${badgeStyle}`}
          >
            {project.category}
          </span>
        </div>

        {/* Hover Overlay with Independent Action Icons (Bug-Free Event Handling) */}
        <div className="absolute inset-0 bg-[#0B1120]/80 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3 z-20">
          {/* 1. Details Icon Button -> ONLY opens project modal */}
          <button
            type="button"
            onClick={handleDetailsClick}
            title={`View details for ${project.title}`}
            aria-label={`Open details modal for ${project.title}`}
            className="h-11 w-11 rounded-full bg-slate-900/95 hover:bg-indigo-500 text-slate-200 hover:text-white border border-slate-700 hover:border-indigo-400 flex items-center justify-center transition-all duration-200 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <InformationCircleIcon className="h-6 w-6" />
          </button>

          {/* 2. GitHub Icon Link -> ONLY opens GitHub repository */}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleExternalLinkClick}
            title={`Open GitHub repository for ${project.title}`}
            aria-label={`Open GitHub repository for ${project.title} in new tab`}
            className="h-11 w-11 rounded-full bg-slate-900/95 hover:bg-slate-100 hover:text-slate-950 text-slate-200 border border-slate-700 flex items-center justify-center transition-all duration-200 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <CodeBracketIcon className="h-5 w-5" />
          </a>

          {/* 3. Live Demo Icon Link -> ONLY opens verified live demo if available */}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleExternalLinkClick}
              title={`Open live demo for ${project.title}`}
              aria-label={`Open live demo for ${project.title} in new tab`}
              className="h-11 w-11 rounded-full bg-slate-900/95 hover:bg-cyan-500 text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-400 flex items-center justify-center transition-all duration-200 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowTopRightOnSquareIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
            {project.title}
          </h3>

          <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/70 text-[11px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer Actions (Accessible on Mobile & Desktop) */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleDetailsClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-500/20 text-xs font-medium text-slate-200 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-400/40 transition-colors"
          >
            <InformationCircleIcon className="w-4 h-4 text-indigo-400" />
            <span>Details</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleExternalLinkClick}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700/80 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/70 transition-colors"
            >
              <CodeBracketIcon className="w-3.5 h-3.5" />
              <span>{project.githubLabel || "GitHub"}</span>
            </a>

            {project.secondaryGithubUrl && (
              <a
                href={project.secondaryGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleExternalLinkClick}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700/80 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/70 transition-colors"
              >
                <CodeBracketIcon className="w-3.5 h-3.5" />
                <span>{project.secondaryGithubLabel || "Backend"}</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleExternalLinkClick}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500 text-xs font-medium text-cyan-200 hover:text-white border border-cyan-400/30 hover:border-cyan-400 transition-colors"
              >
                <span>Live Demo</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
