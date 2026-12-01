"use client";
import React, { Fragment } from "react";
import Image from "next/image";
import { Dialog, Transition } from "@headlessui/react";
import {
  XMarkIcon,
  CodeBracketIcon,
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  CpuChipIcon,
} from "@heroicons/react/24/outline";

const Modal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <Transition appear show={Boolean(project)} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div
            className="fixed inset-0 bg-[#050914]/80 backdrop-blur-sm"
            aria-hidden="true"
          />
        </Transition.Child>

        {/* Scrollable Modal Container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95 translate-y-2"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-2"
            >
              <Dialog.Panel className="w-full max-w-3xl rounded-2xl bg-[#10192D] border border-slate-700/80 shadow-2xl overflow-hidden text-left align-middle">
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 px-6 py-4 bg-slate-900/95 border-b border-slate-800">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-xs font-mono text-indigo-300 mb-1.5">
                      {project.category}
                    </span>
                    <Dialog.Title
                      as="h3"
                      className="text-xl sm:text-2xl font-bold text-slate-50"
                    >
                      {project.title}
                    </Dialog.Title>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project details modal"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                  {/* Visual Preview */}
                  <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                    <Image
                      src={project.image}
                      alt={`${project.title} overview preview`}
                      width={800}
                      height={450}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Overview / Description */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                      Project Overview
                    </h4>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {project.overview || project.shortDescription}
                    </p>
                  </div>

                  {/* Main Functionality */}
                  {project.features && project.features.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
                        Main Functionality &amp; Key Features
                      </h4>
                      <ul className="space-y-2.5">
                        {project.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Architecture Note */}
                  {project.architecture && (
                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-300 mb-1.5">
                        <CpuChipIcon className="w-4 h-4" />
                        <span>Architecture &amp; Implementation</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {project.architecture}
                      </p>
                    </div>
                  )}

                  {/* Technology Stack */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer with Links & Close Button */}
                <div className="px-6 py-4 bg-slate-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 transition-colors"
                    >
                      <CodeBracketIcon className="w-4 h-4 text-indigo-400" />
                      <span>{project.githubLabel || "GitHub Repository"}</span>
                      <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-slate-400" />
                    </a>

                    {project.secondaryGithubUrl && (
                      <a
                        href={project.secondaryGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 transition-colors"
                      >
                        <CodeBracketIcon className="w-4 h-4 text-indigo-400" />
                        <span>
                          {project.secondaryGithubLabel || "Secondary Repo"}
                        </span>
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-sm font-medium text-white transition-all shadow-md shadow-indigo-500/20"
                      >
                        <span>Live Demo</span>
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-300 hover:text-white border border-slate-700 transition-colors ml-auto"
                  >
                    Close
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal;
