import React from "react";
import Link from "next/link";

const MenuOverlay = ({ links, onClose }) => {
  return (
    <div className="md:hidden border-t border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
      <ul className="flex flex-col space-y-1">
        {links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.path}
              onClick={onClose}
              className="block px-3.5 py-2.5 text-base font-medium text-slate-300 rounded-lg hover:text-white hover:bg-indigo-500/10 transition-colors"
            >
              {link.title}
            </Link>
          </li>
        ))}
        <li className="pt-3 mt-2 border-t border-slate-800">
          <Link
            href="#cv"
            onClick={onClose}
            className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 rounded-lg transition-all shadow-md shadow-indigo-500/20"
          >
            View / Download CV
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default MenuOverlay;
