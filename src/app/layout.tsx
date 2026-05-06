import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "./context/LangContext";
import BodyWrapper from "./BodyWrapper";

export const metadata: Metadata = {
  title: "Dr. Menna Hassona – Clinical Psychologist",
  description:
    "Professional portfolio of Dr. Menna Hassona, Clinical Psychologist & Therapist specializing in CBT, trauma-informed care, and mindfulness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-full bg-white antialiased">
        <LangProvider>
          <BodyWrapper>{children}</BodyWrapper>
        </LangProvider>
      </body>
    </html>
  );
}
