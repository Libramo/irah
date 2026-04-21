"use client";

import Image from "next/image";

const cols = [
  {
    heading: "Recherche",
    links: [
      "Civilisations préhistoriques",
      "Antiquité classique",
      "Mondes médiévaux",
      "Ères coloniales",
      "Méthodes numériques",
    ],
  },
  {
    heading: "Institut",
    links: [
      "À propos de l'IRAH",
      "Chercheurs",
      "Expéditions",
      "Publications",
      "Archives",
    ],
  },
  {
    heading: "Participer",
    links: [
      "Candidature bourse",
      "Bénévolat terrain",
      "Faire un don",
      "Presse & Médias",
      "Contact",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e2d9cc] bg-[#f2ede5]">
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              {/* <div className="w-8 h-8 border border-[#c9a84c] flex items-center justify-center">
                <span className="text-[#c9a84c] text-sm font-700">I</span>
              </div>
              <div>
                <div className="text-[#1a1612] text-sm tracking-[0.2em] uppercase font-700">
                  IRAH
                </div>
                <div className="text-[#a09080] text-[9px] tracking-[0.2em] uppercase">
                  Créé en 2014
                </div>
              </div> */}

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
            </div>
            <p className="text-[#a09080] text-xs leading-relaxed font-400">
              Institut de Recherche
              <br />
              Archéologique et Historique
              <br />
              CERD, Djibouti
            </p>
            <div className="mt-6 h-px bg-gradient-to-r from-[#c9a84c] to-transparent" />
          </div>

          {cols.map((col) => (
            <div key={col.heading}>
              <div className="text-[#c9a84c] text-[10px] tracking-[0.35em] uppercase font-600 mb-5">
                {col.heading}
              </div>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#a09080] hover:text-[#1a1612] text-xs font-400 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#e2d9cc] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#c0b8b0] text-[10px] tracking-[0.15em] font-400">
            © {new Date().getFullYear()} Institut de Recherche Archéologique et
            Historique. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {[
              "Politique de confidentialité",
              "Conditions d'utilisation",
              "Accessibilité",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#c0b8b0] hover:text-[#a09080] text-[10px] tracking-[0.1em] font-400 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
