"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const navLinks = [
  { label: "Recherche", href: "#research" },
  // { label: "Expéditions", href: "#expeditions" },
  { label: "Publications", href: "#publications" },
  { label: "Chercheurs", href: "#fellows" },
  { label: "À propos", href: "#about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#f7f3ed]/95 border-b border-[#e8e0d4]"
            : "bg-transparent"
        }`}
        style={{ backdropFilter: scrolled ? "blur(12px)" : "none" }}
      >
        <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="IRAH"
              width={60}
              height={40}
              className="object-contain"
            />
            <div>
              <div className="text-[#1a1612] text-sm tracking-[0.2em] uppercase font-700">
                IRAH
              </div>
              <div className="text-[#a09080] text-[9px] tracking-[0.2em] uppercase font-400">
                Créé en 2014
              </div>
            </div>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#6b5f52] hover:text-[#1a1612] text-xs tracking-[0.15em] uppercase font-500 transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#c9a84c] group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:block text-[9px] tracking-[0.25em] uppercase font-600 text-[#c9a84c] border border-[#c9a84c] px-5 py-2.5 hover:bg-[#c9a84c] hover:text-white transition-all duration-300"
          >
            Candidature
          </a>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`block w-6 h-px bg-[#1a1612] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-px bg-[#1a1612] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-px bg-[#1a1612] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#f7f3ed]/98 flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setMenuOpen(false)}
                className="text-[#1a1612] text-4xl font-300 tracking-wide"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
