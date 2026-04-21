"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const areas = [
  {
    number: "01",
    title: "Civilisations préhistoriques et Paléolithique",
    subtitle: "Paléolithique à l'Âge du Bronze",
    description:
      "Étude systématique des sociétés pré-littéraires par la culture matérielle, l'analyse isotopique et la reconstruction environnementale sur des sites afro-eurasiens.",
    tags: ["Analyse lithique", "Zooarchéologie", "Palynologie"],
    accent: "#c9a84c",
  },
  {
    number: "02",
    title: "Antiquité classique",
    subtitle: "Grèce, Rome et Proche-Orient",
    description:
      "Fouilles et recherche textuelle examinant les transformations politiques, culturelles et économiques de l'Antiquité méditerranéenne et proche-orientale.",
    tags: ["Numismatique", "Épigraphie", "Histoire architecturale"],
    accent: "#8b4a2f",
  },
  {
    number: "03",
    title: "Mondes médiévaux",
    subtitle: "500 – 1500 apr. J.-C.",
    description:
      "Analyse interculturelle des sociétés médiévales, de l'Empire carolingien aux conquêtes mongoles, intégrant preuves documentaires et matérielles.",
    tags: ["Études de manuscrits", "Fortifications", "Réseaux commerciaux"],
    accent: "#2e6b5e",
  },
  {
    number: "04",
    title: "Ères coloniale et post-coloniale",
    subtitle: "1500 apr. J.-C. — Présent",
    description:
      "Examen critique de la culture matérielle de l'ère coloniale, du patrimoine contesté et de la politique de la pratique archéologique dans les régions anciennement colonisées.",
    tags: ["Archéologie historique", "Études mémoirielles", "Restitution"],
    accent: "#c9a84c",
  },
];

function ResearchCard({
  area,
  index,
}: {
  area: (typeof areas)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative border border-[#e2d9cc] hover:border-[#c9a84c] transition-colors duration-500 p-8 cursor-pointer overflow-hidden bg-[#f7f3ed] hover:bg-[#faf7f2]"
    >
      <div
        className="text-[#e8e0d4] font-800 mb-6 leading-none group-hover:text-[#ddd5c8] transition-colors duration-500"
        style={{ fontSize: "64px" }}
      >
        {area.number}
      </div>

      <div
        className="w-6 h-px mb-5 group-hover:w-12 transition-all duration-500"
        style={{ background: area.accent }}
      />

      <div
        className="text-[9px] tracking-[0.3em] uppercase font-600 mb-2"
        style={{ color: area.accent }}
      >
        {area.subtitle}
      </div>

      <h3
        className="text-[#1a1612] font-700 mb-4 leading-snug"
        style={{ fontSize: "clamp(18px, 2vw, 22px)" }}
      >
        {area.title}
      </h3>

      <p className="text-[#6b5f52] text-sm leading-relaxed mb-6 font-400">
        {area.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {area.tags.map((tag) => (
          <span
            key={tag}
            className="text-[9px] tracking-[0.15em] uppercase border border-[#e2d9cc] px-3 py-1 text-[#a09080] font-500 group-hover:border-[#d0c8bc] transition-colors duration-500"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M4 10H16M10 4L16 10L10 16"
            stroke={area.accent}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </motion.article>
  );
}

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" className="py-32 max-w-[1400px] mx-auto px-8">
      <div ref={ref} className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-8 h-px bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-[10px] tracking-[0.4em] uppercase font-600">
            Domaines d'enquête
          </span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[#1a1612] font-800 leading-tight"
          style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
        >
          Axes de <span className="text-[#c9a84c]">Recherche</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="origin-left mt-6 h-px bg-gradient-to-r from-[#e2d9cc] to-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#e2d9cc]">
        {areas.map((area, i) => (
          <div key={area.number} className="bg-[#f7f3ed]">
            <ResearchCard area={area} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
