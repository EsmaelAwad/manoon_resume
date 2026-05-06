"use client";
import { motion } from "framer-motion";
import { useLang } from "../context/LangContext";
import content from "../../../content.json";

interface ExperienceItem {
  id: number;
  role_en: string;
  role_ar: string;
  org_en: string;
  org_ar: string;
  period: string;
  period_ar: string;
  description_en: string;
  description_ar: string;
}

export default function Experience() {
  const { lang, isRTL } = useLang();
  const t = content[lang].experience;
  const items: ExperienceItem[] = content.experience;

  return (
    <section
      id="experience"
      dir={isRTL ? "rtl" : "ltr"}
      className="py-20 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-4xl mx-auto px-6">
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

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className={`absolute top-0 bottom-0 w-0.5 bg-teal-100 ${
              isRTL ? "right-4 md:right-6" : "left-4 md:left-6"
            }`}
          />

          <div className="flex flex-col gap-10">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                className={`relative flex gap-6 md:gap-10 ${
                  isRTL ? "flex-row-reverse" : "flex-row"
                }`}
                initial={{ opacity: 0, x: isRTL ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
              >
                {/* Timeline dot */}
                <div
                  className={`flex-shrink-0 relative z-10 w-8 h-8 md:w-12 md:h-12 rounded-full bg-white border-2 border-teal-400 flex items-center justify-center shadow-sm mt-1 ${
                    isRTL ? "mr-0" : "ml-0"
                  }`}
                >
                  <div className="w-3 h-3 rounded-full bg-teal-500" />
                </div>

                {/* Card */}
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div
                    className={`flex flex-wrap items-start justify-between gap-2 mb-3 ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-800">
                        {lang === "en" ? item.role_en : item.role_ar}
                      </h3>
                      <p className="text-sm text-teal-600 font-medium">
                        {lang === "en" ? item.org_en : item.org_ar}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-white bg-teal-500 px-3 py-1 rounded-full whitespace-nowrap">
                      {lang === "en" ? item.period : item.period_ar}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === "en" ? item.description_en : item.description_ar}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Resume */}
        <motion.div
          className="mt-14 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="/resources/pdfs/resume.pdf"
            download
            className="inline-flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-xl shadow-lg transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {t.downloadResume}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
