"use client";
import { useLang } from "./context/LangContext";

export default function BodyWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isRTL } = useLang();

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className={`min-h-screen ${
        isRTL ? "font-arabic" : "font-sans"
      }`}
    >
      {children}
    </div>
  );
}
