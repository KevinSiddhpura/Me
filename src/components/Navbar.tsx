"use client";

import React from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/terminal-commands";
import { Terminal as TerminalIcon, ExternalLink } from "lucide-react";

type NavbarProps = {
  onCommand: (cmd: string) => void;
};

const Navbar = React.memo(function Navbar({ onCommand }: NavbarProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-2 sm:mx-4 mt-2 sm:mt-3">
        <div className="max-w-4xl mx-auto bg-[#0d1117]/90 backdrop-blur-md border border-[#30363d] rounded-lg px-2.5 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between shadow-lg shadow-black/30 gap-1 overflow-hidden">
          {/* Left: Logo / Name */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#3fb950] animate-pulse" />
              <TerminalIcon size={14} className="text-[#3fb950] hidden sm:block" />
            </div>
            <span className="text-[#c9d1d9] font-semibold text-xs sm:text-sm tracking-tight whitespace-nowrap">
              <span className="sm:hidden">K<span className="text-[#58a6ff]">S</span></span>
              <span className="hidden sm:inline">Kevin<span className="text-[#58a6ff]">Siddhpura</span></span>
            </span>
          </div>

          {/* Center: Nav Items - Desktop */}
          <div className="hidden sm:flex items-center gap-0.5">
            {NAV_ITEMS.slice(0, 4).map((item) => (
              <button
                key={item.command}
                onClick={() => onCommand(item.command)}
                className="px-3 py-1.5 text-xs text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d] rounded-md transition-all duration-150 font-medium flex items-center gap-1.5"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-0.5 shrink-0 min-w-0">
            {/* Mobile nav items (compact) */}
            <div className="flex sm:hidden items-center gap-0 overflow-hidden">
              {NAV_ITEMS.slice(0, 4).map((item) => (
                <button
                  key={item.command}
                  onClick={() => onCommand(item.command)}
                  className="px-1 py-1 text-[10px] text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d] rounded transition-all duration-150 font-medium whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="w-px h-4 bg-[#30363d] mx-0.5 hidden sm:block" />

            <button
              onClick={() => onCommand("github")}
              className="p-1 sm:p-1.5 text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d] rounded-md transition-all duration-150"
              title="GitHub"
            >
              <ExternalLink size={14} className="sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => onCommand("linkedin")}
              className="p-1 sm:p-1.5 text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d] rounded-md transition-all duration-150"
              title="LinkedIn"
            >
              <ExternalLink size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
});

export default Navbar;
