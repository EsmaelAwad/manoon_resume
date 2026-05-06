"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import content from "../../../content.json";
/* eslint-disable @next/next/no-img-element */

interface Certificate {
  id: number;
  title_en: string;
  title_ar: string;
  date: string;
  issuer_en: string;
  issuer_ar: string;
  description_en: string;
  description_ar: string;
  image: string;
}

function CertModal({
  cert,
  onClose,
}: {
  cert: Certificate;
  onClose: () => void;
}) {
  const [lightbox, setLightbox] = useState(false);
  const { lang, isRTL } = useLang();
  const t = content[lang].modal;
  const title = lang === "en" ? cert.title_en : cert.title_ar;
  const issuer = lang === "en" ? cert.issuer_en : cert.issuer_ar;
  const description =
    lang === "en" ? cert.description_en : cert.description_ar;

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />

        {/* Modal Panel — bottom-sheet on mobile, centered card on sm+ */}
        <motion.div
          className="relative z-10 bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-lg flex flex-col overflow-hidden"
          style={{ maxHeight: "92dvh" }}
          dir={isRTL ? "rtl" : "ltr"}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag handle — mobile only */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden shrink-0">
            <div className="w-10 h-1 rounded-full bg-slate-200" />
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 end-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white flex items-center justify-center transition-colors shadow-sm"
            aria-label={t.close}
          >
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image — full, not cropped, tap to zoom */}
          <div
            className="relative w-full bg-slate-50 shrink-0 cursor-zoom-in"
            onClick={() => setLightbox(true)}
          >
            <img
              src={cert.image}
              alt={title}
              className="w-full h-auto block"
              style={{ maxHeight: "52vh", objectFit: "contain" }}
            />
            {/* Zoom hint */}
            <div className="absolute bottom-2 end-2 bg-black/50 rounded-full px-2 py-1 flex items-center gap-1 pointer-events-none">
              <svg className="w-3 h-3 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              <span className="text-white text-[10px] font-medium leading-none">
                {lang === "ar" ? "اضغط للتكبير" : "Tap to zoom"}
              </span>
            </div>
          </div>

          {/* Info — scrollable */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 flex flex-col gap-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 leading-snug pe-6">
              {title}
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-wider mb-0.5">
                  {t.issuer}
                </p>
                <p className="text-sm text-slate-700">{issuer}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-wider mb-0.5">
                  {t.date}
                </p>
                <p className="text-sm text-slate-700">
                  {new Date(cert.date).toLocaleDateString(
                    lang === "ar" ? "ar-EG" : "en-GB",
                    { year: "numeric", month: "long", day: "numeric" }
                  )}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-wider mb-0.5">
                  {t.description}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[60] bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            {/* Scrollable + pinch-zoomable container */}
            <div
              className="w-full h-full overflow-auto"
              style={{ touchAction: "pan-x pan-y pinch-zoom" }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={cert.image}
                alt={title}
                className="block w-full h-auto"
              />
            </div>

            {/* Close */}
            <button
              className="absolute top-4 end-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center transition-colors"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Hint */}
            <p className="absolute bottom-6 inset-x-0 text-center text-white/50 text-xs pointer-events-none select-none">
              {lang === "ar" ? "قرصي للتكبير · اضغطي خارجاً للإغلاق" : "Pinch to zoom · Tap close to exit"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Certificates() {
  const { lang, isRTL } = useLang();
  const t = content[lang].certificates;
  const certs: Certificate[] = content.certificates;
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section
      id="certificates"
      dir={isRTL ? "rtl" : "ltr"}
      className="py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-3">
            {t.heading}
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm lg:text-base">
            {t.subheading}
          </p>
          <div className="mt-4 mx-auto w-16 h-1 bg-teal-500 rounded-full" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-shadow bg-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelected(cert)}
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={cert.image}
                  alt={lang === "en" ? cert.title_en : cert.title_ar}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-white text-xs font-medium">
                    {lang === "en" ? "View Details" : "عرض التفاصيل"}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">
                  {lang === "en" ? cert.title_en : cert.title_ar}
                </h3>
                <p className="text-xs text-teal-600 mt-1">
                  {lang === "en" ? cert.issuer_en : cert.issuer_ar}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <CertModal cert={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
