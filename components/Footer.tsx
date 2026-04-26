"use client";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const NAV = [
  { key: "nav_home", href: "#home" },
  { key: "nav_services", href: "#services" },
  { key: "nav_doctors", href: "#doctors" },
  { key: "nav_reviews", href: "#reviews" },
  { key: "nav_contacts", href: "#contacts" },
] as const;

export default function Footer() {
  const { t } = useLang();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contacts" className="relative bg-[#050101] overflow-hidden">
      {/* Top accent */}
      <div className="divider" />

      {/* Orb */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none opacity-6"
        style={{
          background: "radial-gradient(ellipse at bottom, #8B1E1E, transparent)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#8B1E1E] flex items-center justify-center shadow-[0_0_20px_rgba(139,30,30,0.4)]">
                <span className="font-playfair text-white font-bold text-sm">V</span>
              </div>
              <div>
                <div className="font-playfair font-bold text-xl text-white">vita</div>
                <div className="text-[9px] text-[#C9A84C] tracking-[0.25em] uppercase -mt-0.5">
                  стоматология
                </div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              {t("footer_tagline")}
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                {
                  label: "Instagram",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  ),
                },
                {
                  label: "Telegram",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M22 2L11 13"/>
                      <path d="M22 2L15 22l-4-9-9-4 20-7z"/>
                    </svg>
                  ),
                },
              ].map(({ label, svg }) => (
                <motion.button
                  key={label}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/40 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-colors duration-300"
                >
                  {svg}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold text-white/70 tracking-widest uppercase mb-5">
              {t("footer_links")}
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV.map(({ key, href }) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-white/40 hover:text-[#C9A84C] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-px bg-[#8B1E1E] group-hover:w-3 transition-all duration-300" />
                    {t(key as Parameters<typeof t>[0])}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold text-white/70 tracking-widest uppercase mb-5">
              {t("footer_contact")}
            </h3>
            <ul className="flex flex-col gap-4">
              {[
                { Icon: MapPin, val: t("footer_address") },
                { Icon: Phone, val: t("footer_phone") },
                { Icon: Mail, val: t("footer_email") },
              ].map(({ Icon, val }) => (
                <li key={val} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#8B1E1E]/15 border border-[#8B1E1E]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={13} className="text-[#C9A84C]" />
                  </div>
                  <span className="text-sm text-white/45">{val}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-white/70 tracking-widest uppercase mb-5">
              {t("footer_hours")}
            </h3>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-7 h-7 rounded-lg bg-[#8B1E1E]/15 border border-[#8B1E1E]/20 flex items-center justify-center flex-shrink-0">
                <Clock size={13} className="text-[#C9A84C]" />
              </div>
              <div className="flex flex-col gap-2">
                {[
                  t("footer_weekdays"),
                  t("footer_saturday"),
                  t("footer_sunday"),
                ].map((line) => (
                  <span key={line} className="text-sm text-white/45">
                    {line}
                  </span>
                ))}
              </div>
            </div>
            {/* Open badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/08">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
              <span className="text-xs text-green-400 font-medium">
                {t("nav_home") === "Асосӣ" ? "Ҳоло кушодаст" : "Сейчас открыто"}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Vita Стоматология. {t("footer_rights")}.
          </p>
          <p className="text-xs text-white/20">
            Душанбе, Таджикистан
          </p>
        </div>
      </div>
    </footer>
  );
}
