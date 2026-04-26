"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

const SERVICES = [
  {
    key: "therapy",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 4C13 4 8 10 8 16c0 4 1.5 7 4 9.5L20 36l8-10.5C30.5 23 32 20 32 16c0-6-5-12-12-12z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 18h8M20 14v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: "orthodontics",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="6" y="14" width="28" height="12" rx="6" stroke="currentColor" strokeWidth="2"/>
        <line x1="13" y1="14" x2="13" y2="26" stroke="currentColor" strokeWidth="2"/>
        <line x1="20" y1="14" x2="20" y2="26" stroke="currentColor" strokeWidth="2"/>
        <line x1="27" y1="14" x2="27" y2="26" stroke="currentColor" strokeWidth="2"/>
        <line x1="6" y1="20" x2="34" y2="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
      </svg>
    ),
  },
  {
    key: "implants",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 4v20M17 8l3-4 3 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 16h12M12 20h16M14 24h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <ellipse cx="20" cy="32" rx="8" ry="4" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    key: "prosthetics",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M10 28c0-4 2-8 10-8s10 4 10 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 12c0-4 3-8 12-8s12 4 12 8c0 3-2 6-4 8H12c-2-2-4-5-4-8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: "whitening",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="2"/>
        <path d="M20 6v4M20 30v4M6 20h4M30 20h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10.1 10.1l2.83 2.83M27.07 27.07l2.83 2.83M10.1 29.9l2.83-2.83M27.07 12.93l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: "children",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="20" cy="14" r="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 34c0-6 3.6-10 8-10s8 4 8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 14.5c1 1.5 7 1.5 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="17.5" cy="12.5" r="1" fill="currentColor"/>
        <circle cx="22.5" cy="12.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
] as const;

function ServiceCard({ svc, index }: { svc: typeof SERVICES[number]; index: number }) {
  const { t } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -14, y: x * 14 });
  };

  const titleKey = `service_${svc.key}` as Parameters<typeof t>[0];
  const descKey = `service_${svc.key}_desc` as Parameters<typeof t>[0];

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.1, 0, 1] }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
      }}
      className="group relative rounded-2xl p-7 glass cursor-default overflow-hidden"
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          boxShadow: hovered
            ? "inset 0 0 0 1px rgba(139,30,30,0.6), 0 0 50px rgba(139,30,30,0.15)"
            : "inset 0 0 0 1px rgba(139,30,30,0.18)",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Background accent */}
      <motion.div
        className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,30,30,0.12), transparent)",
          filter: "blur(20px)",
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Icon */}
      <div className="relative z-10 mb-5 w-14 h-14 rounded-xl bg-[#8B1E1E]/15 border border-[#8B1E1E]/25 flex items-center justify-center text-[#C9A84C] group-hover:text-white group-hover:bg-[#8B1E1E]/30 transition-all duration-300">
        {svc.icon}
      </div>

      {/* Title */}
      <h3 className="relative z-10 font-playfair text-xl font-semibold text-white mb-3 group-hover:text-gold-gradient transition-all duration-300">
        {t(titleKey)}
      </h3>

      {/* Description */}
      <p className="relative z-10 text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
        {t(descKey)}
      </p>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px"
        style={{ background: "linear-gradient(90deg, #8B1E1E, #C9A84C, transparent)" }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="relative py-28 bg-[#080303] overflow-hidden">
      {/* Background orb */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,30,30,0.06), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8B1E1E]/30 bg-[#8B1E1E]/08 mb-5"
          >
            <span className="text-xs text-[#C9A84C] tracking-[0.2em] uppercase font-medium">
              {t("services_badge")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl font-bold text-white mb-4"
          >
            {t("services_title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            {t("services_subtitle")}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.key} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
