"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { X, CheckCircle, ChevronDown } from "lucide-react";

const SERVICES_KEYS = [
  "service_therapy",
  "service_orthodontics",
  "service_implants",
  "service_prosthetics",
  "service_whitening",
  "service_children",
] as const;

const TIME_KEYS = ["appt_morning", "appt_afternoon", "appt_evening"] as const;

export default function AppointmentModal({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [time, setTime] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(onClose, 2800);
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#8B1E1E]/60 focus:bg-white/8 transition-all duration-300";

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center px-4"
        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      >
        {/* Modal */}
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 60, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #110606 0%, #1A0808 100%)",
            border: "1px solid rgba(139,30,30,0.35)",
            boxShadow:
              "0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(139,30,30,0.12)",
          }}
        >
          {/* Top accent line */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #8B1E1E, #C9A84C, #8B1E1E, transparent)",
            }}
          />

          {/* Header */}
          <div className="px-7 pt-7 pb-5 flex items-start justify-between">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-white mb-1">
                {t("appt_title")}
              </h2>
              <p className="text-white/45 text-sm">{t("appt_subtitle")}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all duration-200 flex-shrink-0 ml-4"
            >
              <X size={18} />
            </motion.button>
          </div>

          <div className="px-7 pb-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                  >
                    <CheckCircle size={64} className="text-[#C9A84C] mb-4" />
                  </motion.div>
                  <p className="text-white font-medium text-lg">{t("appt_success")}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("appt_name")}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("appt_phone")}
                    className={inputClass}
                  />
                  <div className="relative">
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <option value="" style={{ background: "#1A0808" }}>
                        {t("appt_service")}
                      </option>
                      {SERVICES_KEYS.map((k) => (
                        <option key={k} value={k} style={{ background: "#1A0808" }}>
                          {t(k as Parameters<typeof t>[0])}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
                    />
                  </div>
                  <div className="relative">
                    <select
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <option value="" style={{ background: "#1A0808" }}>
                        {t("appt_time")}
                      </option>
                      {TIME_KEYS.map((k) => (
                        <option key={k} value={k} style={{ background: "#1A0808" }}>
                          {t(k as Parameters<typeof t>[0])}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(139,30,30,0.6)" }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-2 w-full py-4 rounded-xl bg-[#8B1E1E] text-white font-semibold text-base transition-colors duration-300 hover:bg-[#AE2727]"
                  >
                    {t("appt_submit")}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
