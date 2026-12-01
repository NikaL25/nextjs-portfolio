import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nextjs-portfolio-psi-lime.vercel.app"),
  title: "Nika Lomiashvili | Software Engineer",
  description:
    "Portfolio of Nika Lomiashvili, a Software Engineer based in Tbilisi, Georgia, specializing in Python (FastAPI, Django, Flask), React, React Native, REST APIs, PostgreSQL, MongoDB, and LLM/RAG AI agents.",
  keywords: [
    "Nika Lomiashvili",
    "Software Engineer",
    "Python Developer",
    "FastAPI",
    "Django",
    "React Developer",
    "React Native Developer",
    "Full-Stack Developer",
    "LangChain",
    "RAG",
    "Tbilisi Georgia",
  ],
  authors: [{ name: "Nika Lomiashvili", url: "https://github.com/NikaL25/" }],
  creator: "Nika Lomiashvili",
  openGraph: {
    title: "Nika Lomiashvili | Software Engineer",
    description:
      "Software Engineer experienced in Python, FastAPI, Django, React, React Native, REST APIs, PostgreSQL, MongoDB, and LangChain/Langflow RAG systems.",
    url: "https://nextjs-portfolio-psi-lime.vercel.app",
    siteName: "Nika Lomiashvili — Software Engineer Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nika Lomiashvili | Software Engineer",
    description:
      "Software Engineer building full-stack web & mobile applications with Python, FastAPI, Django, React, React Native, and RAG AI agents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-background text-gray-100 selection:bg-accent/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
