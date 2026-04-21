"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";

const fellows = [
  {
    name: "M. Salah Zakaria",
    title: "Directeur de l'Institut",
    specialty: "Archeologie et histoires",
    institution: "Université de France",
    img: "/salah-zakaria.jpeg",
    initials: "SZ",
    hue: "#c9a84c",
  },
  {
    name: "Mme Ayan Yonis",
    title: "Chercheuse associée",
    specialty: "Sociologie",
    institution: "Université Anta Diop",

    initials: "AY",
    hue: "#2e6b5e",
  },
  {
    name: "Aboubaker Farah Elmi",
    title: "Chef de projet",
    specialty: "Gestion de projet",
    institution: "Université du Bénin",

    initials: "AF",
    hue: "#8b4a2f",
  },
  // {
  //   name: "Prof. Amara Singh",
  //   title: "Chercheur principal",
  //   specialty: "Archéologie d'Asie du Sud",
  //   institution: "Université de Delhi",
  //   initials: "AS",
  //   hue: "#c9a84c",
  // },
  // {
  //   name: "Dr. Camille Fontaine",
  //   title: "Post-doctorante",
  //   specialty: "Art rupestre africain",
  //   institution: "Paris I Panthéon-Sorbonne",
  //   initials: "CF",
  //   hue: "#6b5f52",
  // },
  // {
  //   name: "Prof. Marcus Hofmann",
  //   title: "Chercheur émérite",
  //   specialty: "Antiquité classique",
  //   institution: "Freie Universität Berlin",
  //   initials: "MH",
  //   hue: "#8a6f2e",
  // },
];

function FellowCard({
  fellow,
  index,
}: {
  fellow: (typeof fellows)[0] & { img?: string };
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.09 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] border border-[#e2d9cc] group-hover:border-[#c9a84c] transition-colors duration-500 overflow-hidden mb-4 bg-[#f2ede5]">
        {fellow.img ? (
          <Image
            src={fellow.img}
            alt={fellow.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 240 320"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id={`rg-${index}`} cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor={fellow.hue} stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f2ede5" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="240" height="320" fill="#f2ede5" />
            <rect width="240" height="320" fill={`url(#rg-${index})`} />
            <line
              x1="120"
              y1="40"
              x2="120"
              y2="320"
              stroke={fellow.hue}
              strokeWidth="0.5"
              opacity="0.15"
            />
            <circle
              cx="120"
              cy="120"
              r="60"
              stroke={fellow.hue}
              strokeWidth="0.6"
              fill="none"
              opacity="0.12"
            />
            <circle
              cx="120"
              cy="120"
              r="40"
              stroke={fellow.hue}
              strokeWidth="0.4"
              fill="none"
              opacity="0.08"
            />
            <text
              x="120"
              y="132"
              textAnchor="middle"
              fill={fellow.hue}
              fontSize="28"
              opacity="0.2"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="3"
            >
              {fellow.initials}
            </text>
          </svg>
        )}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to top, ${fellow.hue}20 0%, transparent 60%)`,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/80">
          <div className="text-[#1a1612] text-xs font-600">
            {fellow.institution}
          </div>
        </div>
      </div>

      <div
        className="text-[9px] tracking-[0.3em] uppercase font-600 mb-1"
        style={{ color: fellow.hue }}
      >
        {fellow.title}
      </div>

      <h3 className="text-[#1a1612] font-700 leading-snug mb-1 text-base">
        {fellow.name}
      </h3>

      <div className="text-[#a09080] text-[11px] font-400">
        {fellow.specialty}
      </div>
    </motion.div>
  );
}

export default function Fellows() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="fellows"
      className="py-32 bg-[#f2ede5] border-t border-[#e2d9cc]"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div ref={ref} className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-px bg-[#6b5f52]" />
            <span className="text-[#6b5f52] text-[10px] tracking-[0.4em] uppercase font-600">
              Nos chercheurs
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
              Chercheurs <span className="text-[#c9a84c]">Associés</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-end gap-1"
            >
              {/* <div
                className="text-[#c9a84c] font-800"
                style={{ fontSize: "36px", lineHeight: 1 }}
              >
                89
              </div>
              <div className="text-[#a09080] text-[10px] tracking-[0.25em] uppercase font-500">
                Chercheurs actifs dans le monde
              </div> */}
            </motion.div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {fellows.map((fellow, i) => (
            <FellowCard key={fellow.name} fellow={fellow} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[#e2d9cc] pt-12"
        >
          <p className="text-[#6b5f52] text-sm leading-relaxed max-w-lg font-400">
            Le programme de bourses de l'IRAH soutient les chercheurs à tous les
            stades de leur carrière. Les candidatures sont ouvertes chaque
            année.
          </p>
          <a
            href="#contact"
            className="flex-shrink-0 group flex items-center gap-4 border border-[#c9a84c] px-8 py-4 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white transition-all duration-300 font-600"
          >
            <span className="text-[11px] tracking-[0.3em] uppercase">
              Soumettre une candidature
            </span>
            <span className="w-4 h-px bg-current group-hover:w-6 transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
