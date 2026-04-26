"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";

const NAV_KEYS = [
  { key: "nav_home", href: "#home" },
  { key: "nav_services", href: "#services" },
  { key: "nav_doctors", href: "#doctors" },
  { key: "nav_reviews", href: "#reviews" },
  { key: "nav_contacts", href: "#contacts" },
] as const;

export default function Header({
  onBookClick,
}: {
  onBookClick: () => void;
}) {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-dark shadow-[0_4px_40px_rgba(0,0,0,0.5)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-10 h-10 rounded-full bg-[#8B1E1E] flex items-center justify-center shadow-[0_0_20px_rgba(139,30,30,0.5)]">
              <span className="font-playfair text-white font-bold text-sm leading-none">V</span>
            </div>
            <div>
              <span className="font-playfair font-bold text-xl text-white tracking-wide">vita</span>
              <div className="text-[9px] text-[#C9A84C] tracking-[0.25em] uppercase -mt-0.5">
                стоматология
              </div>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_KEYS.map(({ key, href }) => (
              <button
                key={key}
                onClick={() => handleNav(href)}
                className="relative text-sm text-white/70 hover:text-white transition-colors duration-200 group"
              >
                {t(key as Parameters<typeof t>[0])}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A84C] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Toggle */}
            <div className="flex items-center gap-1 p-1 rounded-full border border-white/10 bg-white/5">
              {(["ru", "tj"] as const).map((l) => (
                <motion.button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest transition-all duration-300 ${
                    lang === l
                      ? "bg-[#8B1E1E] text-white shadow-[0_0_12px_rgba(139,30,30,0.5)]"
                      : "text-white/50 hover:text-white"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {l}
                </motion.button>
              ))}
            </div>

            {/* Book button */}
            <motion.button
              onClick={onBookClick}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139,30,30,0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full bg-[#8B1E1E] text-white text-sm font-medium transition-all duration-300 hover:bg-[#AE2727]"
            >
              {t("nav_book")}
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 glass-dark border-t border-[#8B1E1E]/20 px-6 py-6 flex flex-col gap-4"
          >
            {NAV_KEYS.map(({ key, href }, i) => (
              <motion.button
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleNav(href)}
                className="text-left text-lg text-white/80 hover:text-white py-2 border-b border-white/5"
              >
                {t(key as Parameters<typeof t>[0])}
              </motion.button>
            ))}
            {/* Language toggle mobile */}
            <div className="flex items-center gap-2 mt-2">
              {(["ru", "tj"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`flex-1 py-2 rounded-full text-sm font-medium uppercase tracking-widest transition-all ${
                    lang === l ? "bg-[#8B1E1E] text-white" : "border border-white/20 text-white/50"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <motion.button
              onClick={() => { setMobileOpen(false); onBookClick(); }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 w-full py-3 rounded-full bg-[#8B1E1E] text-white font-medium"
            >
              {t("nav_book")}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
