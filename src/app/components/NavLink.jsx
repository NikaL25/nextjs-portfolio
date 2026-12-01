import React from "react";
import Link from "next/link";

const NavLink = ({ href, title, onClick }) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-3 py-2 text-sm font-medium text-slate-300 rounded-lg transition-all duration-200 hover:text-white hover:bg-indigo-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      {title}
    </Link>
  );
};

export default NavLink;
