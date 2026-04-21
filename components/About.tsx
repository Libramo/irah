"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const milestones = [
  {
    id: 1,
    year: "2014",
    text: "Créé par décret présidentiel en septembre 2014 et rattaché au centre d'Etudes et de Recherche de Djibouti",
  },
  {
    id: 2,
    year: "",
    text: "Projet « Sauvegarde et Valorisation des jeu et sports traditionnels des pays de la Corne de l'Afrique »",
  },
  { id: 3, year: "", text: "Programme sur les chefferies traditionnelles" },
  {
    id: 4,
    year: "2020-2024",
    text: "Programme Archéologie/Disciplines connexes et Enjeux patrimoniaux (2020-2024)",
  },
  {
    id: 5,
    year: "",
    text: "Projet « Création d'un dépôt de fouilles archéologiques »",
  },
  {
    id: 6,
    year: "",
    text: "Projet « Constitution, traitement et conservation de corpus oraux de la recherche en sciences humaines »",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-32 max-w-[1400px] mx-auto px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-px bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-[10px] tracking-[0.4em] uppercase font-600">
              Depuis 1923
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#1a1612] font-800 leading-tight mb-8"
            style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
          >
            Un siècle <span className="text-[#c9a84c]">d'enquête</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-[#6b5f52] text-sm leading-loose font-400">
              L'institut de Recherches Archéologiques et Historiques fait partie
              des six instituts du Centre d'Etudes et de Recherche de Djibouti
              (CERD). Créé par décret présidentiel en septembre 2014, il a
              succédé à l'ex - Institut des Sciences Sociales et a pour vocation
              de promouvoir la recherche en sciences humaines et sociales et
              d'accroître la sensibilisation du public aux problématiques
              patrimoniales.
            </p>
            {/* <p className="text-[#6b5f52] text-sm leading-loose font-400">
              Au cours du siècle écoulé, l'IRAH a évolué d'une institution
              philologique européocentrée vers une entreprise de recherche
              véritablement mondiale, englobant les fouilles archéologiques, la
              recherche archivistique, les études de culture matérielle et la
              théorie critique de la connaissance historique.
            </p> */}
            <p className="text-[#6b5f52] text-sm leading-loose font-400">
              Nous sommes guidés par la conviction que comprendre le passé
              humain n'est pas un luxe mais une nécessité — que le temps profond
              de l'archéologie et la longue durée de l'histoire sont des outils
              essentiels pour naviguer dans un présent turbulent.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-10 border-t border-[#e2d9cc] pt-8 grid grid-cols-3 gap-6"
          >
            {[
              { v: "45+", l: "Pays" },
              { v: "12", l: "Langues" },
              { v: "100", l: "Ans" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  className="text-[#c9a84c] font-800 mb-1"
                  style={{ fontSize: "36px", lineHeight: 1 }}
                >
                  {s.v}
                </div>
                <div className="text-[#a09080] text-[10px] tracking-[0.25em] uppercase font-500">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative pl-8">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#e2d9cc] to-transparent" />
          <div className="space-y-0">
            {milestones.map((m, i) => {
              const mRef = useRef(null);
              const mInView = useInView(mRef, { once: true, margin: "-60px" });
              return (
                <motion.div
                  key={m.id}
                  ref={mRef}
                  initial={{ opacity: 0, x: 20 }}
                  animate={mInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="relative pb-10 last:pb-0 group"
                >
                  <div className="absolute -left-[33px] top-1 w-2 h-2 border border-[#c9a84c] bg-[#f7f3ed] group-hover:bg-[#c9a84c] transition-colors duration-300" />
                  <div className="text-[#c9a84c] text-[11px] tracking-[0.3em] uppercase font-600 mb-2">
                    {m.year}
                  </div>
                  <p className="text-[#6b5f52] text-sm leading-relaxed font-400">
                    {m.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
