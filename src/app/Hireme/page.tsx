"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function HireMePage(): React.ReactElement {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-600 dark:from-slate-900 dark:to-slate-950 px-6 py-20 text-center">
      <section className="max-w-3xl bg-white/90 dark:bg-slate-900/80 rounded-2xl shadow-lg ring-1 ring-slate-200 dark:ring-slate-800 p-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          Hire Me to Build Your Next.js Website
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
          I specialize in creating fast, modern, and fully responsive websites using{" "}
          <span className="font-semibold text-sky-600 dark:text-sky-400">Next.js</span> and{" "}
          <span className="font-semibold text-sky-600 dark:text-sky-400">TypeScript</span>.
          Whether it’s a portfolio, business site, or custom web app — I can bring your
          ideas to life with professional code, clean design, and smooth animations.
        </p>

        <p className="text-base text-slate-500 dark:text-slate-400 mb-10">
          Let's collaborate to make something incredible together.
        </p>

        <a
          href="https://linkedin.com/in/muhammad-ashar-4181272b7"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-6 py-3 rounded-lg shadow transition-all duration-200"
        >
          Access me Via LinkedIn
          <ArrowRight className="w-4 h-4" />
        </a>

        <footer className="mt-12 text-xs text-slate-400">
          © {new Date().getFullYear()} Ashar — Next.js Developer
        </footer>
      </section>
    </main>
  );
}
