"use client";

import React, { useState } from "react";

export default function ProfessionalContactForm():  React.ReactElement {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const contactEmail = "raoolex@proton.me";

  function validate() {
    return name.trim().length > 1 && subject.trim().length > 2 && message.trim().length > 5;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      // Simulate sending — replace this with your API call
      await new Promise((res) => setTimeout(res, 700));
      setStatus("sent");
      setName("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section className="max-w-3xl mt-32 mb-32 mx-auto p-6 bg-black dark:bg-slate-900/80 rounded-2xl shadow-lg ring-1 ring-slate-200 dark:ring-slate-800">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white dark:text-slate-100">Contact</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Use this form to send a message. You can also reach me directly at:</p>
        <div className="mt-3 inline-flex items-center gap-3">
          <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M2 6.5v11A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 19.5 4h-15A2.5 2.5 0 0 0 2 6.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <a href={`mailto:${contactEmail}`} className="text-sm font-medium text-sky-600 hover:underline dark:text-sky-400">{contactEmail}</a>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="flex flex-col">
            <span className="text-sm text-slate-600 dark:text-slate-300">Your name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              name="name"
              placeholder="Jane Doe"
              required
              aria-required
              className="mt-2 block w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:border-slate-700 dark:text-slate-100"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-slate-600 dark:text-slate-300">Subject</span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              type="text"
              name="subject"
              placeholder="Quick question about..."
              required
              className="mt-2 block w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:border-slate-700 dark:text-slate-100"
            />
          </label>
        </div>

        <label className="flex flex-col">
          <span className="text-sm text-slate-600 dark:text-slate-300">Message</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            name="message"
            rows={6}
            placeholder="Write your message..."
            required
            className="mt-2 block w-full rounded-lg border border-slate-200 bg-transparent px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:border-slate-700 dark:text-slate-100"
          />
        </label>

        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            <p>
              Sending to: <span className="font-medium text-slate-900 dark:text-slate-100">{contactEmail}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed dark:bg-sky-500"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <a href={`mailto:${contactEmail}`} className="text-sm px-3 py-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200">
              Mail directly
            </a>
          </div>
        </div>

        <div aria-live="polite">
          {status === "error" && (
            <p className="text-sm text-rose-600">Please complete all fields correctly before sending.</p>
          )}
          {status === "sent" && (
            <p className="text-sm text-emerald-600">This form is currently not working so email as directly at: {contactEmail} </p>
          )}
        </div>
      </form>

      <footer className="mt-6 text-xs text-slate-400">This form is a UI example — replace the simulated submit with your API endpoint or email service.</footer>
    </section>
  );
}
