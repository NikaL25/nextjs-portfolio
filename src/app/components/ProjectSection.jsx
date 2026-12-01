"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import Modal from "./Modal";
import { projectsData, projectCategories } from "../data/portfolioData";

const INITIAL_VISIBLE_COUNT = 6;

const ProjectSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: projectsData.length };
    projectCategories.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = projectsData.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  const visibleProjects = useMemo(() => {
    if (showAll) return filteredProjects;
    return filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredProjects, showAll]);

  const remainingCount = Math.max(
    0,
    filteredProjects.length - INITIAL_VISIBLE_COUNT
  );

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-slate-800/70 scroll-mt-16"
    >
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-300 bg-sky-500/10 border border-sky-400/20 px-3 py-1 rounded-full mb-3">
          04 / Portfolio
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
              My Projects
            </h2>
            <p className="text-slate-400 text-base mt-2 max-w-2xl">
              Verified full-stack applications, frontend interfaces, standalone
              backend REST APIs, and responsive landing pages.
            </p>
          </div>
          <p className="text-xs font-mono text-slate-400 bg-slate-900/70 border border-slate-800 px-3 py-1.5 rounded-lg self-start md:self-auto">
            Showing {visibleProjects.length} of {filteredProjects.length}{" "}
            projects
          </p>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5 mb-10"
      >
        {projectCategories.map((category) => (
          <ProjectTag
            key={category}
            name={category}
            count={categoryCounts[category]}
            isSelected={selectedCategory === category}
            onClick={handleCategoryChange}
          />
        ))}
      </div>

      {/* Projects Grid */}
      <motion.ul
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                onOpenDetails={(proj) => setSelectedProject(proj)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* View More / Show Less Toggle Button */}
      {remainingCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-indigo-500/20 text-sm font-medium text-slate-100 hover:text-white border border-slate-700/80 hover:border-indigo-400/50 transition-all duration-200 shadow-md shadow-slate-950/30 hover:-translate-y-0.5"
          >
            {showAll ? (
              <>
                <span>Show Less</span>
                <ChevronUpIcon className="w-4 h-4 text-cyan-400" />
              </>
            ) : (
              <>
                <span>View More Projects ({remainingCount} more)</span>
                <ChevronDownIcon className="w-4 h-4 text-cyan-400" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      <Modal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectSection;
