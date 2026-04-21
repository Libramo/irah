"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const expeditions = [
  { id: "EXP-2024-07", location: "Périphérie de Göbekli Tepe", country: "Turquie", region: "Anatolie", coords: "37°13′N 38°55′E", status: "Active", season: "Saison 12", director: "Prof. Elena Marchetti", focus: "Enclos rituels néolithiques pré-céramiques et assemblages fauniques", team: 18 },
  { id: "EXP-2024-03", location: "Prospection du Delta du Nil", country: "Égypte", region: "Basse-Égypte", coords: "30°52′N 31°20′E", status: "Active", season: "Saison 4", director: "Dr. Yusuf Al-Rashidi", focus: "Architecture administrative et religieuse de la Basse Époque", team: 22 },
  { id: "EXP-2023-11", location: "Abords de Palenque", country: "Mexique", region: "Chiapas", coords: "17°29′N 92°02′O", status: "Analyse", season: "Saison 7", director: "Dr. Sofia Ruiz-Torres", focus: "Terrasses agricoles et gestion de l'eau chez les Mayas classiques", team: 14 },
  { id: "EXP-2024-09", location: "Sites de la Vallée de l'Indus", country: "Pakistan", region: "Province du Sind", coords: "27°19′N 68°08′E", status: "Active", season: "Saison 3", director: "Prof. Amara Singh", focus: "Urbanisme et production artisanale dans les centres harappéens secondaires", team: 16 },
  { id: "EXP-2023-06", location: "Art rupestre saharien", country: "Algérie", region: "Monts Ahaggar", coords: "23°18′N 5°34′E", status: "Rapport", season: "Saison 2", director: "Dr. Camille Fontaine", focus: "Pictographies de l'époque pastorale et modèles d'occupation", team: 9 },
];

const statusColor: Record<string, string> = { Active: "#2e6b5e", Analyse: "#c9a84c", Rapport: "#a09080" };
const statusBg: Record<string, string> = { Active: "#f0f7f5", Analyse: "#fdf8ee", Rapport: "#f5f3f0" };

export default function Expeditions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<string | null>(null);
  const selectedExp = expeditions.find((e) => e.id === selected);

  return (
    <section id="expeditions" className="py-32 bg-[#f2ede5] border-t border-b border-[#e2d9cc]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div ref={ref} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }} className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#2e6b5e]" />
              <span className="text-[#2e6b5e] text-[10px] tracking-[0.4em] uppercase font-600">Opérations de terrain</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} className="text-[#1a1612] font-800 leading-tight" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              Expéditions <span className="text-[#2e6b5e]">Actives</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} className="flex gap-6">
            {Object.entries(statusColor).map(([status, color]) => (
              <div key={status} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                <span className="text-[#a09080] text-[10px] tracking-[0.2em] uppercase font-500">{status}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 border border-[#e2d9cc] bg-[#f7f3ed]">
          <div className="lg:col-span-3 divide-y divide-[#e2d9cc]">
            {expeditions.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08 }}
                onClick={() => setSelected(selected === exp.id ? null : exp.id)}
                className={`group flex items-center gap-6 p-6 cursor-pointer transition-colors duration-300 ${selected === exp.id ? "bg-[#f2ede5]" : "hover:bg-[#faf7f2]"}`}
              >
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: statusColor[exp.status] ?? "#a09080" }} />
                <span className="text-[#a09080] text-[10px] tracking-[0.15em] w-28 flex-shrink-0 hidden md:block font-500">{exp.id}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[#1a1612] font-600 text-base leading-snug group-hover:text-[#c9a84c] transition-colors duration-300">{exp.location}</div>
                  <div className="text-[#a09080] text-[11px] tracking-[0.08em] mt-0.5 font-400">{exp.region}, {exp.country}</div>
                </div>
                <span className="text-[#a09080] text-[10px] tracking-[0.1em] hidden lg:block flex-shrink-0 font-400">{exp.coords}</span>
                <div className="flex-shrink-0 text-right">
                  <div className="text-[#c9a84c] text-lg font-700 leading-none">{exp.team}</div>
                  <div className="text-[#a09080] text-[9px] tracking-[0.2em] uppercase font-500">chercheurs</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-[#e2d9cc]">
            <AnimatePresence mode="wait">
              {selectedExp ? (
                <motion.div key={selectedExp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="p-8 h-full">
                  <div className="text-[#a09080] text-[10px] tracking-[0.3em] uppercase font-500 mb-4">{selectedExp.id} · {selectedExp.season}</div>
                  <div className="text-[#1a1612] font-700 mb-2 leading-snug" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>{selectedExp.location}</div>
                  <div className="text-[#c9a84c] text-[11px] tracking-[0.2em] uppercase font-600 mb-6">{selectedExp.region}, {selectedExp.country}</div>
                  <div className="h-px bg-[#e2d9cc] mb-6" />
                  <div className="space-y-4">
                    <div>
                      <div className="text-[#a09080] text-[9px] tracking-[0.3em] uppercase font-600 mb-1">Thème de recherche</div>
                      <p className="text-[#6b5f52] text-sm leading-relaxed font-400">{selectedExp.focus}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      {[
                        { label: "Directeur", value: selectedExp.director },
                        { label: "Coordonnées", value: selectedExp.coords },
                        { label: "Équipe", value: `${selectedExp.team} chercheurs` },
                        { label: "Statut", value: selectedExp.status },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="text-[#a09080] text-[9px] tracking-[0.25em] uppercase font-600 mb-1">{item.label}</div>
                          <div className="text-[#1a1612] text-sm font-500">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8">
                    <a href="#" className="inline-flex items-center gap-3 text-[#c9a84c] text-[11px] tracking-[0.25em] uppercase font-600 group">
                      Voir les rapports
                      <span className="w-6 h-px bg-[#c9a84c] group-hover:w-10 transition-all duration-300" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 h-full flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 border border-[#e2d9cc] flex items-center justify-center mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#d0c8bc" strokeWidth="1" />
                      <line x1="12" y1="2" x2="12" y2="22" stroke="#d0c8bc" strokeWidth="1" />
                      <line x1="2" y1="12" x2="22" y2="12" stroke="#d0c8bc" strokeWidth="1" />
                      <circle cx="12" cy="12" r="2" fill="#c9a84c" />
                    </svg>
                  </div>
                  <p className="text-[#c0b8b0] text-sm italic font-300">Sélectionner une expédition</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
