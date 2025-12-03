"use client";

import { motion } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
}

export default function Navbar({ activeSection, scrollToSection }: NavbarProps) {
  const menuItems = ["home", "about", "skill", "project", "education"];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center items-center px-4"
    >
      <div className="glass-card px-2 py-2 rounded-full flex items-center gap-1 sm:gap-2 shadow-lg bg-white/10 backdrop-blur-md border border-white/20">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            className={`
              relative px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300
              ${
                activeSection === item
                  ? "text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }
            `}
          >
            {activeSection === item && (
              <motion.div
                layoutId="activeSection"
                className="absolute inset-0 bg-primary/20 rounded-full border border-primary/30"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10 capitalize">{item}</span>
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
