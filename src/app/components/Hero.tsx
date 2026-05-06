"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "../context/LangContext";
import content from "../../../content.json";

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const { lang, isRTL } = useLang();
  const t = content[lang].hero;

  return (
    <section
      id="hero"
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 flex items-center"
    >
      <div
        className={`max-w-6xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-14 ${
          isRTL ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Profile Image */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-72 h-80 lg:w-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-teal-100">
            <Image
              src="/resources/pictures/profile.jpg"
              alt="Dr. Menna Hassona"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/20 to-transparent" />
          </div>
          <motion.div
            className="mt-4 mx-auto w-fit px-5 py-2 bg-teal-600 text-white text-sm font-medium rounded-full shadow-md text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {t.title}
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <div className="flex-1 flex flex-col gap-8">
          <FadeUp delay={0}>
            <p className="text-teal-600 font-medium text-base mb-1 tracking-wide">
              {t.greeting}
            </p>
            <h1 className="font-bold text-slate-800 leading-tight text-4xl lg:text-5xl mb-2">
              {t.name}
            </h1>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-teal-700 mb-3">
                {t.aboutHeading}
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                {t.aboutText}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.28}>
            <div className="bg-teal-50 rounded-2xl p-6 shadow-sm border border-teal-100">
              <h2 className="text-lg font-semibold text-teal-700 mb-3">
                {t.journeyHeading}
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                {t.journeyText}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.38} className={isRTL ? "flex justify-end" : "flex"}>
            <motion.a
              href="/resources/pdfs/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl shadow-md transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              {t.downloadCV}
            </motion.a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

