"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

const ORBS = [
  { size: 500, x: -8, y: -15, anim: "float0", dur: 22, delay: 0, opacity: 0.18 },
  { size: 350, x: 85, y: 60, anim: "float1", dur: 28, delay: 4, opacity: 0.14 },
  { size: 250, x: 5, y: 75, anim: "float2", dur: 18, delay: 2, opacity: 0.12 },
  { size: 400, x: 70, y: -5, anim: "float0", dur: 24, delay: 7, opacity: 0.1 },
  { size: 180, x: 45, y: 55, anim: "float1", dur: 16, delay: 3, opacity: 0.16 },
];

import type { Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0 },
};

export default function Hero({ onBookClick }: { onBookClick: () => void }) {
  const { t } = useLang();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080303]"
    >
      {/* Animated orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background:
              i % 2 === 0
                ? "radial-gradient(circle, #8B1E1E, #5C1010)"
                : "radial-gradient(circle, #5C1010, #3D0808)",
            filter: "blur(80px)",
            opacity: orb.opacity,
            animation: `${orb.anim} ${orb.dur}s ease-in-out infinite`,
            animationDelay: `${orb.delay}s`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #080303 100%)",
        }}
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-10 border border-[#8B1E1E]/40 bg-[#8B1E1E]/10 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#C9A84C] pulse-dot" />
          <span className="text-xs font-medium text-[#C9A84C] tracking-[0.2em] uppercase">
            {t("hero_badge")}
          </span>
        </motion.div>

        {/* Heading line 1 */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: 110 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.25, 0.1, 0, 1] }}
            className="font-playfair text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.95] tracking-tight"
          >
            {t("hero_title_1")}
          </motion.h1>
        </div>

        {/* Heading line 2 — gold shimmer */}
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 110 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0, 1] }}
            className="font-playfair text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.95] tracking-tight shimmer-text"
          >
            {t("hero_title_2")}
          </motion.h1>
        </div>

        {/* Decorative line */}
        <motion.div
          variants={item}
          className="w-24 h-px mx-auto mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, #C9A84C, transparent)",
          }}
        />

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl text-white/55 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          {t("hero_subtitle")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 50px rgba(139,30,30,0.65)",
            }}
            whileTap={{ scale: 0.96 }}
            onClick={onBookClick}
            className="px-9 py-4 rounded-full bg-[#8B1E1E] text-white font-medium text-base transition-colors duration-300 hover:bg-[#AE2727] shadow-[0_0_30px_rgba(139,30,30,0.35)]"
          >
            {t("hero_cta_primary")}
          </motion.button>

          <motion.a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="px-9 py-4 rounded-full border border-white/15 text-white font-medium text-base backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
          >
            {t("hero_cta_secondary")}
          </motion.a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          variants={item}
          className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { val: "15+", label: t("stats_years") },
            { val: "5000+", label: t("stats_patients") },
            { val: "20+", label: t("stats_doctors") },
          ].map(({ val, label }) => (
            <div key={label} className="text-center">
              <div className="font-playfair text-3xl font-bold text-gold-gradient">
                {val}
              </div>
              <div className="text-xs text-white/40 tracking-widest uppercase mt-1">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-12 relative overflow-hidden"
          style={{ background: "rgba(201,168,76,0.15)" }}
        >
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2"
            style={{
              background: "linear-gradient(to bottom, transparent, #C9A84C)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
