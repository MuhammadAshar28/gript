"use client";

import React from "react";
import { GraduationCap } from "lucide-react";

export default function CoursesComingSoon(): React.ReactElement {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 text-center px-6 py-16">
      <section className="max-w-2xl bg-white/90 dark:bg-slate-900/80 rounded-2xl shadow-lg ring-1 ring-slate-200 dark:ring-slate-800 p-10">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="p-3 rounded-full bg-sky-100 dark:bg-sky-900/40">
            <GraduationCap className="w-8 h-8 text-sky-600 dark:text-sky-400" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Courses Launching Soon 🎓
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            I’m creating a series of in-depth{" "}
            <span className="font-semibold text-sky-600 dark:text-sky-400">Next.js</span>{" "}
            and{" "}
            <span className="font-semibold text-sky-600 dark:text-sky-400">TypeScript</span>{" "}
            courses designed for modern web developers — focused on real-world projects,
            performance, and clean code.
          </p>

          <p className="text-slate-500 dark:text-slate-400">
            Get ready to level up your skills. Stay tuned for the first course release!
          </p>

       

          <footer className="mt-12 text-xs text-slate-400">
            © {new Date().getFullYear()} — Courses by Ashar
          </footer>
        </div>
      </section>
    </main>
  );
}
