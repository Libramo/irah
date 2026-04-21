"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const words = ["Archéologique", "et Historique"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-end pb-24 pt-24 overflow-hidden bg-[#f7f3ed]"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1a161208 1px, transparent 1px), linear-gradient(to bottom, #1a161208 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      {/* Large background text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute right-[-2vw] top-1/2 -translate-y-1/2 select-none pointer-events-none leading-none text-[#1a1612]"
        style={{
          fontSize: "clamp(180px, 28vw, 420px)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        2014
      </motion.div>

      {/* Gold accent top bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.1 }}
        className="absolute top-0 left-0 right-0 h-1 bg-[#c9a84c] origin-left"
      />

      {/* Compass SVG */}
      <motion.div
        initial={{ opacity: 0, rotate: -15 }}
        animate={{ opacity: 0.08, rotate: 0 }}
        transition={{ duration: 3 }}
        className="absolute top-24 right-20 hidden lg:block pointer-events-none"
      >
        <svg width="200" height="200" viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="78" stroke="#1a1612" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="55" stroke="#1a1612" strokeWidth="0.3" />
          <circle cx="80" cy="80" r="30" stroke="#1a1612" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="3" fill="#c9a84c" />
          <line
            x1="80"
            y1="2"
            x2="80"
            y2="158"
            stroke="#1a1612"
            strokeWidth="0.4"
          />
          <line
            x1="2"
            y1="80"
            x2="158"
            y2="80"
            stroke="#1a1612"
            strokeWidth="0.4"
          />
          <line
            x1="24"
            y1="24"
            x2="136"
            y2="136"
            stroke="#1a1612"
            strokeWidth="0.2"
          />
          <line
            x1="136"
            y1="24"
            x2="24"
            y2="136"
            stroke="#1a1612"
            strokeWidth="0.2"
          />
          <polygon points="80,2 76,18 80,14 84,18" fill="#c9a84c" />
          <text
            x="80"
            y="38"
            textAnchor="middle"
            fill="#1a1612"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="2"
          >
            N
          </text>
          <text
            x="80"
            y="132"
            textAnchor="middle"
            fill="#1a1612"
            fontSize="9"
            fontFamily="Plus Jakarta Sans, sans-serif"
            opacity="0.5"
          >
            S
          </text>
          <text
            x="130"
            y="84"
            textAnchor="middle"
            fill="#1a1612"
            fontSize="9"
            fontFamily="Plus Jakarta Sans, sans-serif"
            opacity="0.5"
          >
            E
          </text>
          <text
            x="30"
            y="84"
            textAnchor="middle"
            fill="#1a1612"
            fontSize="9"
            fontFamily="Plus Jakarta Sans, sans-serif"
            opacity="0.5"
          >
            O
          </text>
        </svg>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-[1400px] mx-auto px-8 w-full"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-10 h-px bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-[10px] tracking-[0.4em] uppercase font-600">
            Institut de Recherche
          </span>
        </motion.div>

        {/* Title */}
        <div className="mb-2">
          {words.map((word, i) => (
            <div key={word} className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.4 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[#1a1612] leading-none tracking-tight font-800"
                style={{ fontSize: "clamp(52px, 9vw, 140px)" }}
              >
                {word}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="origin-left my-8 h-px bg-gradient-to-r from-[#c9a84c] via-[#c9a84c] to-transparent w-2/3"
        />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <p className="text-[#6b5f52] text-sm leading-relaxed max-w-md font-400">
            Faire progresser la connaissance humaine à travers des fouilles
            rigoureuses, une recherche critique et la préservation de notre
            patrimoine commun à Djibouti.
          </p>
          <a
            href="#research"
            className="group flex items-center gap-3 text-[#1a1612] hover:text-[#c9a84c] transition-colors duration-300"
          >
            <span className="text-[11px] tracking-[0.3em] uppercase font-600">
              Explorer
            </span>
            <span className="w-8 h-px bg-current group-hover:w-14 transition-all duration-300" />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 mt-20 border-t border-[#e2d9cc]"
        >
          {[
            // { value: "340+", label: "Expéditions menées" },
            { value: "10+", label: "Chercheurs actifs" },
            { value: "6", label: "Continents" },
            { value: "1 000+", label: "Artefacts catalogués" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="py-6 pr-6 border-r border-[#e2d9cc] last:border-r-0"
            >
              <div
                className="text-[#c9a84c] font-800 mb-1"
                style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}
              >
                {stat.value}
              </div>
              <div className="text-[#a09080] text-[10px] tracking-[0.2em] uppercase font-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#c9a84c] to-transparent"
        />
        <span className="text-[#a09080] text-[9px] tracking-[0.3em] uppercase font-500">
          Défiler
        </span>
      </motion.div>
    </section>
  );
}
