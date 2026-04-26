"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { ShieldCheck, Clock, Award, Microscope } from "lucide-react";

function Counter({ end, suffix = "+" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2200;
    const steps = 70;
    const step = duration / steps;
    let current = 0;
    const inc = end / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const STATS = [
  { end: 15, suffix: "+", labelKey: "stats_years" },
  { end: 5000, suffix: "+", labelKey: "stats_patients" },
  { end: 20, suffix: "+", labelKey: "stats_doctors" },
  { end: 3, suffix: "", labelKey: "stats_clinics" },
] as const;

const FEATURES = [
  { icon: Microscope, titleKey: "why_f1_title", descKey: "why_f1_desc" },
  { icon: Award, titleKey: "why_f2_title", descKey: "why_f2_desc" },
  { icon: ShieldCheck, titleKey: "why_f3_title", descKey: "why_f3_desc" },
  { icon: Clock, titleKey: "why_f4_title", descKey: "why_f4_desc" },
] as const;

export default function Stats() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden py-28">
      {/* Crimson gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #2A0808 0%, #5C1010 40%, #8B1E1E 70%, #3D0A0A 100%)",
        }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Decorative orbs */}
      <div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.1), transparent)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,0,0,0.4), transparent)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-white mb-4"
          >
            {t("stats_title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            {t("stats_subtitle")}
          </motion.p>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STATS.map(({ end, suffix, labelKey }, i) => (
            <motion.div
              key={labelKey}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="text-center group"
            >
              <div
                className="rounded-2xl py-8 px-4 relative overflow-hidden"
                style={{
                  background: "rgba(0,0,0,0.25)",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(201,168,76,0.08), transparent)",
                  }}
                />
                <div className="font-playfair text-5xl md:text-6xl font-black text-gold-gradient mb-2">
                  <Counter end={end} suffix={suffix} />
                </div>
                <div className="text-xs text-white/50 tracking-[0.2em] uppercase font-medium">
                  {t(labelKey as Parameters<typeof t>[0])}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-16" />

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, titleKey, descKey }, i) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(201,168,76,0.12)",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                <Icon size={24} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-white mb-2">
                {t(titleKey as Parameters<typeof t>[0])}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {t(descKey as Parameters<typeof t>[0])}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
