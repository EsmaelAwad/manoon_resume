"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../context/LangContext";
import content from "../../../content.json";

export default function Navbar() {
  const { lang, toggleLang, isRTL } = useLang();
  const t = content[lang].nav;

  const navLinks = [
    { label: t.about, href: "#hero" },
    { label: t.certificates, href: "#certificates" },
    { label: t.experience, href: "#experience" },
    { label: t.contact, href: "#footer" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <nav
        className={`max-w-6xl mx-auto px-6 h-16 flex items-center justify-between ${
          isRTL ? "flex-row-reverse" : "flex-row"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Logo / Name */}
        <motion.a
          href="#hero"
          className="text-slate-800 font-semibold text-lg tracking-wide hover:text-sage-600 transition-colors"
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {t.name}
        </motion.a>

        {/* Nav Links */}
        <div
          className={`hidden md:flex items-center gap-8 ${
            isRTL ? "flex-row-reverse" : "flex-row"
          }`}
        >
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.2 }}
            >
              {link.label}
            </motion.a>
          ))}

          {/* Language Toggle */}
          <motion.button
            onClick={toggleLang}
            className="relative ml-4 px-4 py-1.5 rounded-full border border-slate-300 text-sm font-semibold text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={lang}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {lang === "en" ? "عربي" : "EN"}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile: just toggle */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            onClick={toggleLang}
            className="px-3 py-1 rounded-full border border-slate-300 text-sm font-semibold text-slate-600"
            whileTap={{ scale: 0.95 }}
          >
            {lang === "en" ? "عربي" : "EN"}
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
