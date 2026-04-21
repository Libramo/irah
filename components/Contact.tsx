"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Adresse e-mail valide requise"),
  institution: z.string().min(2, "Institution requise"),
  discipline: z.string().min(1, "Veuillez choisir une discipline"),
  interest: z.string().min(1, "Veuillez choisir un type"),
  message: z.string().min(20, "Veuillez fournir au moins 20 caractères"),
});

type FormValues = z.infer<typeof schema>;

const inputClass =
  "w-full bg-transparent border border-[#e2d9cc] text-[#1a1612] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a84c] transition-colors duration-300 placeholder:text-[#c0b8b0] font-400";
const labelClass =
  "block text-[#a09080] text-[10px] tracking-[0.3em] uppercase mb-2 font-600";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000));
    reset();
  };

  return (
    <section
      id="contact"
      className="py-32 bg-[#f2ede5] border-t border-[#e2d9cc]"
    >
      <div className="max-w-[1400px] mx-auto px-8">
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
                Programme de bourses
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[#1a1612] font-800 leading-tight mb-8"
              style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
            >
              Rejoindre <span className="text-[#c9a84c]">l'Institut</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="space-y-5"
            >
              <p className="text-[#6b5f52] text-sm leading-loose font-400">
                Les bourses de l'IRAH soutiennent la recherche à tous les stades
                — des doctorants entamant leur premier terrain aux chercheurs
                confirmés cherchant une affiliation institutionnelle pour de
                grands projets de fouilles.
              </p>
              <p className="text-[#6b5f52] text-sm leading-loose font-400">
                Les boursiers accèdent à nos collections d'archives,
                laboratoires et u soutien à la publication.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-12 space-y-4"
            >
              {[
                {
                  label: "Ouverture des candidatures",
                  value: "1er septembre chaque année",
                },
                {
                  label: "Notification des décisions",
                  value: "1er décembre chaque année",
                },
                {
                  label: "Durée de la bourse",
                  value: "1 à 3 ans, renouvelable",
                },
                { label: "Renseignements", value: "bourses@irah.cerd.dj" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between border-b border-[#e2d9cc] pb-3"
                >
                  <span className="text-[#a09080] text-[11px] tracking-[0.15em] uppercase font-500">
                    {item.label}
                  </span>
                  <span className="text-[#6b5f52] text-sm font-400">
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            {isSubmitSuccessful ? (
              <div className="border border-[#2e6b5e] bg-[#f0f7f5] p-10 flex flex-col items-center text-center gap-4">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    stroke="#2e6b5e"
                    strokeWidth="1"
                  />
                  <path
                    d="M12 20L18 26L28 14"
                    stroke="#2e6b5e"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="text-[#1a1612] font-700 text-xl">
                  Candidature reçue
                </div>
                <p className="text-[#6b5f52] text-sm leading-relaxed font-400">
                  Merci pour votre intérêt au Programme de bourses de l'IRAH.
                  Notre équipe vous répondra sous 10 jours ouvrables.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Nom complet</label>
                    <input
                      {...register("name")}
                      placeholder="M. Hassan Aouled"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Adresse e-mail</label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="exemple@universite.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Institution</label>
                  <input
                    {...register("institution")}
                    placeholder="Université ou organisme de recherche"
                    className={inputClass}
                  />
                  {errors.institution && (
                    <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                      {errors.institution.message}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Discipline</label>
                    <select
                      {...register("discipline")}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Choisir une discipline</option>
                      <option value="prehistoric">
                        Archéologie préhistorique
                      </option>
                      <option value="classical">Archéologie classique</option>
                      <option value="medieval">Histoire médiévale</option>
                      <option value="modern">Histoire moderne</option>
                      <option value="other">Autre</option>
                    </select>
                    {errors.discipline && (
                      <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                        {errors.discipline.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Type de demande</label>
                    <select
                      {...register("interest")}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Choisir un type</option>
                      <option value="research">Bourse de recherche</option>
                      <option value="postdoc">Post-doctorat</option>
                      <option value="field">Participation terrain</option>
                      <option value="archive">Accès aux archives</option>
                      <option value="collaboration">
                        Collaboration institutionnelle
                      </option>
                    </select>
                    {errors.interest && (
                      <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                        {errors.interest.message}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Note de recherche</label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Décrivez brièvement vos intérêts de recherche et ce que vous espérez tirer d'une affiliation à l'IRAH…"
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && (
                    <p className="text-[#8b4a2f] text-[10px] mt-1 font-500">
                      {errors.message.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full border border-[#c9a84c] text-[#c9a84c] py-4 text-[11px] tracking-[0.35em] uppercase font-700 hover:bg-[#c9a84c] hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting
                    ? "Envoi en cours…"
                    : "Soumettre la candidature"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
