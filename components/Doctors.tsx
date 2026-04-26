"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { Star } from "lucide-react";

const DOCTORS = [
  { num: 1, gradient: "linear-gradient(135deg, #8B1E1E, #5C1010)" },
  { num: 2, gradient: "linear-gradient(135deg, #5C1010, #8B1E1E)" },
  { num: 3, gradient: "linear-gradient(135deg, #7A1A1A, #3D0808)" },
  { num: 4, gradient: "linear-gradient(135deg, #3D0808, #6B1515)" },
] as const;

function DoctorCard({
  num,
  gradient,
  index,
}: {
  num: number;
  gradient: string;
  index: number;
}) {
  const { t } = useLang();
  const nameKey = `doctor${num}_name` as Parameters<typeof t>[0];
  const specKey = `doctor${num}_spec` as Parameters<typeof t>[0];
  const expKey = `doctor${num}_exp` as Parameters<typeof t>[0];
  const initKey = `doctor${num}_init` as Parameters<typeof t>[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.1, 0, 1] }}
      whileHover={{ y: -8 }}
      className="group glass rounded-2xl overflow-hidden cursor-default"
    >
      {/* Avatar area */}
      <div className="relative h-48 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: gradient }}
        />
        {/* Subtle pattern */}
        <div className="absolute inset-0 grid-bg opacity-20" />
        {/* Glow on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.15), transparent)",
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
        {/* Initials */}
        <div className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center border-2 border-white/20 shadow-xl"
          style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }}
        >
          <span className="font-playfair text-2xl font-bold text-white">
            {t(initKey)}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-playfair text-lg font-semibold text-white mb-1 leading-tight group-hover:text-gold-gradient transition-all duration-300">
          {t(nameKey)}
        </h3>
        <p className="text-[#C9A84C] text-sm font-medium mb-3">{t(specKey)}</p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-white/40">{t(expKey)}</span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className="text-[#C9A84C] fill-[#C9A84C]" />
            ))}
          </div>
        </div>

        {/* Bottom accent */}
        <motion.div
          className="mt-4 h-px"
          style={{
            background:
              "linear-gradient(90deg, #8B1E1E, #C9A84C, transparent)",
          }}
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
        />
      </div>
    </motion.div>
  );
}

export default function Doctors() {
  const { t } = useLang();

  return (
    <section id="doctors" className="relative py-28 bg-[#0A0404] overflow-hidden">
      {/* Orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, #8B1E1E, transparent)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-8"
        style={{
          background: "radial-gradient(circle, #5C1010, transparent)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8B1E1E]/30 bg-[#8B1E1E]/08 mb-5"
          >
            <span className="text-xs text-[#C9A84C] tracking-[0.2em] uppercase font-medium">
              {t("doctors_badge")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-white mb-4"
          >
            {t("doctors_title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-md mx-auto"
          >
            {t("doctors_subtitle")}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 divider mx-auto max-w-xs"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doc, i) => (
            <DoctorCard key={doc.num} {...doc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
