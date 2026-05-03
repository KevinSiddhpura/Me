"use client";

import React from "react";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Heart } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="fixed bottom-0 left-0 right-0 z-40"
    >
      <div className="mx-2 sm:mx-4 mb-2 sm:mb-3">
        <div className="max-w-4xl mx-auto bg-[#0d1117]/85 backdrop-blur-md border border-[#30363d] rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between text-[11px] sm:text-xs shadow-lg shadow-black/20">
          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-3 text-[#8b949e]">
            <span className="hidden sm:inline">
              © 2026 Kevin Siddhpura
            </span>
            <span className="sm:hidden">© 2026 Kevin</span>
            <span className="text-[#30363d]">|</span>
            <span>Rajkot, India</span>
          </div>

          {/* Center - build info */}
          <div className="hidden sm:flex items-center gap-1.5 text-[#8b949e]">
            <span className="text-[#3fb950]">●</span>
            <span>Built with AI & caffeine</span>
          </div>

          {/* Right - links */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="https://github.com/KevinSiddhpura"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#8b949e] hover:text-[#c9d1d9] transition-colors"
            >
              <GitBranch size={12} className="sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kevinsiddhpura/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#8b949e] hover:text-[#c9d1d9] transition-colors"
            >
              <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <span className="text-[#30363d] hidden sm:inline">|</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
