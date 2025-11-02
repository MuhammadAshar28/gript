"use client";

import React from "react";
import { Clock } from "lucide-react";

export default function ComingSoonPage(): React.ReactElement {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-400 via-white to-slate-600 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 text-center px-6 py-16">
      <section className="max-w-2xl bg-white/90 dark:bg-slate-900/80 rounded-2xl shadow-lg ring-1 ring-slate-200 dark:ring-slate-800 p-10">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="p-3 rounded-full bg-sky-100 dark:bg-sky-900/40">
            <Clock className="w-8 h-8 text-sky-600 dark:text-sky-400" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Something Awesome is Coming 🚀
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            We’re working on launching a modern product built with{" "}
            <span className="font-semibold text-sky-600 dark:text-sky-400">Next.js</span>{" "}
            and{" "}
            <span className="font-semibold text-sky-600 dark:text-sky-400">
              TypeScript
            </span>{" "}
            — crafted for performance, beauty, and innovation.
          </p>

          <p className="text-slate-500 dark:text-slate-400">
            Stay tuned — launch details are on the way!
          </p>

          <div className="mt-6">
            <a
              href="https://linkedin.com/in/muhammad-ashar-4181272b7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow transition-all"
            >
             If you have an Idea Notify Me on LinkedIn
            </a>
          </div>

          <footer className="mt-12 text-xs text-slate-400">
            © {new Date().getFullYear()} — Built by Ashar
          </footer>
        </div>
      </section>
    </main>
  );
}
