"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { Star, Quote } from "lucide-react";

const REVIEWS = [1, 2, 3, 4] as const;

function ReviewCard({ num, index }: { num: number; index: number }) {
  const { t } = useLang();
  const textKey = `review${num}_text` as Parameters<typeof t>[0];
  const nameKey = `review${num}_name` as Parameters<typeof t>[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.1, 0, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group glass rounded-2xl p-7 relative overflow-hidden cursor-default"
    >
      {/* Hover border glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{}}
        style={{ boxShadow: "inset 0 0 0 1px rgba(139,30,30,0.18)" }}
        whileHover={{ boxShadow: "inset 0 0 0 1px rgba(201,168,76,0.35), 0 0 40px rgba(139,30,30,0.12)" }}
        transition={{ duration: 0.3 }}
      />

      {/* Quote icon */}
      <div className="absolute top-5 right-6 opacity-10">
        <Quote size={48} className="text-[#C9A84C]" fill="currentColor" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="text-[#C9A84C] fill-[#C9A84C]" />
        ))}
      </div>

      {/* Text */}
      <p className="text-white/65 text-sm leading-relaxed mb-6 relative z-10">
        "{t(textKey)}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold font-playfair flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #8B1E1E, #5C1010)",
            border: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          {t(nameKey).charAt(0)}
        </div>
        <div>
          <div className="text-white text-sm font-medium">{t(nameKey)}</div>
          <div className="flex gap-0.5 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
          opacity: 0,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export default function Testimonials() {
  const { t } = useLang();

  return (
    <section id="reviews" className="relative py-28 bg-[#080303] overflow-hidden">
      {/* Background orbs */}
      <div
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none opacity-6"
        style={{
          background: "radial-gradient(circle, #8B1E1E, transparent)",
          filter: "blur(100px)",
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
              {t("reviews_badge")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-white mb-4"
          >
            {t("reviews_title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-md mx-auto"
          >
            {t("reviews_subtitle")}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 divider mx-auto max-w-xs"
          />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {REVIEWS.map((num, i) => (
            <ReviewCard key={num} num={num} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
