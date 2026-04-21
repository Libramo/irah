"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const featured = {
  title:
    "La recontextualisation des dépôts votifs à Çatalhöyük : nouvelles perspectives sur la mémoire communautaire néolithique",
  authors: ["Elena Marchetti", "David Osei"],
  journal: "Journal of Archaeological Theory",
  volume: "Vol. 41, N° 3",
  year: 2024,
  abstract:
    "La réanalyse des saisons de fouilles 2019–2023 sur le monticule oriental révèle un schéma jusqu'ici méconnu de conservation et de dépôt délibérés d'objets sous les sols résidentiels, suggérant une relation plus complexe entre le domestique et le sacré que ce qui avait été théorisé.",
  doi: "10.1234/jat.2024.0312",
};

const publications = [
  {
    title:
      "Réseaux commerciaux de l'Âge du Fer au Levant méridional : la pétrographie céramique comme preuve",
    authors: ["Y. Al-Rashidi"],
    journal: "Levant",
    year: 2024,
    type: "Article",
  },
  {
    title: "Réévaluation de la chronologie de l'expansion de Tiwanaku",
    authors: ["S. Ruiz-Torres", "C. Fontaine"],
    journal: "Latin American Antiquity",
    year: 2024,
    type: "Article",
  },
  {
    title:
      "Méthodes de reconstruction numérique sur les sites patrimoniaux : une évaluation critique",
    authors: ["A. Singh"],
    journal: "Internet Archaeology",
    year: 2023,
    type: "Note",
  },
  {
    title:
      "Données archéobotaniques sur l'agriculture précoce dans le Croissant fertile",
    authors: ["E. Marchetti", "M. Hofmann"],
    journal: "Vegetation History & Archaeobotany",
    year: 2023,
    type: "Article",
  },
  {
    title: "Revue annuelle IRAH des méthodes de terrain",
    authors: ["Comité éditorial IRAH"],
    journal: "Collection des Monographies IRAH",
    year: 2024,
    type: "Monographie",
  },
];

const typeColor: Record<string, string> = {
  Article: "#c9a84c",
  Note: "#2e6b5e",
  Monographie: "#8b4a2f",
};

export default function Publications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="publications" className="py-32 max-w-[1400px] mx-auto px-8">
      <div ref={ref} className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-8 h-px bg-[#8b4a2f]" />
          <span className="text-[#8b4a2f] text-[10px] tracking-[0.4em] uppercase font-600">
            Production scientifique
          </span>
        </motion.div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#1a1612] font-800 leading-tight"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            Publications <span className="text-[#8b4a2f]">Récentes</span>
          </motion.h2>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            href="#"
            className="group flex items-center gap-3 text-[#a09080] hover:text-[#c9a84c] transition-colors duration-300 flex-shrink-0 font-600"
          >
            <span className="text-[11px] tracking-[0.25em] uppercase">
              Toutes les publications
            </span>
            <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
          </motion.a>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="origin-left mt-6 h-px bg-gradient-to-r from-[#e2d9cc] to-transparent"
        />
      </div>

      {/* Featured */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="group border border-[#e2d9cc] hover:border-[#c9a84c] transition-colors duration-500 p-8 md:p-12 mb-1 relative overflow-hidden cursor-pointer bg-[#f7f3ed] hover:bg-[#faf7f2]"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-[#c9a84c]" />
        <div className="pl-6 md:pl-10">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-[#c9a84c] text-[9px] tracking-[0.35em] uppercase border border-[#c9a84c] px-3 py-1 font-600">
              À la une
            </span>
            <span className="text-[#a09080] text-[9px] tracking-[0.2em] uppercase font-500">
              {featured.journal} · {featured.volume} · {featured.year}
            </span>
          </div>
          <h3
            className="text-[#1a1612] font-700 group-hover:text-[#c9a84c] transition-colors leading-snug mb-4"
            style={{ fontSize: "clamp(18px, 2.2vw, 26px)" }}
          >
            {featured.title}
          </h3>
          <div className="text-[#c9a84c] text-sm font-600 mb-5">
            {featured.authors.join(", ")}
          </div>
          <p className="text-[#6b5f52] text-sm leading-relaxed max-w-3xl mb-6 font-400">
            {featured.abstract}
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[#a09080] text-[10px] tracking-[0.2em] font-400">
              DOI : {featured.doi}
            </span>
            <a
              href="#"
              className="flex items-center gap-2 text-[#c9a84c] text-[11px] tracking-[0.25em] uppercase font-600 group/link"
            >
              Lire l'article
              <span className="w-4 h-px bg-[#c9a84c] group-hover/link:w-8 transition-all duration-300" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* List */}
      <div className="divide-y divide-[#ede8e0]">
        {publications.map((pub, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 + i * 0.07 }}
            className="group flex flex-col md:flex-row md:items-center gap-4 py-5 cursor-pointer hover:bg-[#faf7f2] transition-colors duration-300 px-2"
          >
            <div
              className="text-[9px] tracking-[0.2em] uppercase w-24 flex-shrink-0 px-2 py-1 text-center font-600"
              style={{
                color: typeColor[pub.type] ?? "#a09080",
                border: `1px solid ${typeColor[pub.type] ?? "#a09080"}40`,
                background: `${typeColor[pub.type] ?? "#a09080"}08`,
              }}
            >
              {pub.type}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[#1a1612] font-600 leading-snug text-base group-hover:text-[#c9a84c] transition-colors duration-300">
                {pub.title}
              </div>
              <div className="text-[#a09080] text-[11px] mt-1 font-400">
                {pub.authors.join(", ")} · {pub.journal}
              </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <span className="text-[#a09080] text-[11px] font-400">
                {pub.year}
              </span>
              <svg
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8H13M8 3L13 8L8 13"
                  stroke="#c9a84c"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
