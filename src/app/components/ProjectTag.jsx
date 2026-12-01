import React from "react";

const ProjectTag = ({ name, count, onClick, isSelected }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(name)}
      aria-pressed={isSelected}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
        isSelected
          ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white border-transparent shadow-md shadow-indigo-500/25"
          : "bg-slate-900/75 text-slate-300 border-slate-800 hover:text-white hover:border-indigo-400/40 hover:bg-slate-800/80"
      }`}
    >
      <span>{name}</span>
      {typeof count === "number" && (
        <span
          className={`px-1.5 py-0.5 text-xs font-mono rounded-md ${
            isSelected
              ? "bg-white/20 text-white"
              : "bg-slate-800 text-slate-400"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default ProjectTag;
