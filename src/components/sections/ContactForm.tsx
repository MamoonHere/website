"use client";

import { useState } from "react";
import Link from "next/link";
import { INDUSTRIES } from "@/constants";

const CALENDAR_URL = "https://calendar.app.google/rpfbyLxbZSSddKTbA";

type FormState = "idle" | "submitting" | "success" | "error";

interface Fields {
  fullName: string;
  company: string;
  industry: string;
  email: string;
  challenge: string;
}

const EMPTY: Fields = { fullName: "", company: "", industry: "", email: "", challenge: "" };

const inputBase =
  "w-full font-body text-base text-white bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3.5 " +
  "placeholder:text-white/25 focus:outline-none focus:border-brand-primary transition-colors duration-200";

const labelBase = "block font-body text-sm text-white/50 mb-2";

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong");
      }
      setState("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="flex flex-col items-start gap-8">
        <div className="flex items-center gap-4">
          <span className="flex items-center justify-center w-12 h-12 rounded-full
                           bg-brand-primary/15 border border-brand-primary/30 shrink-0">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
              <path d="M4 11.5L9 16.5L18 6" stroke="#12D9DE" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="font-heading font-bold text-white text-xl">Message sent.</p>
            <p className="font-body text-white/50 text-sm mt-0.5">We&apos;ll get back to you within one business day.</p>
          </div>
        </div>

        <p className="font-body text-white/60 text-base leading-relaxed max-w-sm">
          One of our senior team members will follow up directly. In the meantime, if you&apos;d
          prefer to lock in a time yourself, go ahead below.
        </p>

        <div className="w-full h-px bg-white/10" />

        <Link
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-heading font-bold
                     text-[13px] tracking-[0.16em]
                     px-7 py-3.5 rounded-lg border border-white/15 text-white/70
                     hover:border-brand-primary hover:text-white transition-all duration-200"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <rect x="1" y="2.5" width="14" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M1 6.5h14" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5 1v3M11 1v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          BOOK A MEETING YOURSELF
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className={labelBase}>Full name <span className="text-brand-primary">*</span></label>
          <input
            id="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            value={fields.fullName}
            onChange={set("fullName")}
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelBase}>Company</label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Horizon Group"
            value={fields.company}
            onChange={set("company")}
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="industry" className={labelBase}>Industry</label>
          <select
            id="industry"
            value={fields.industry}
            onChange={set("industry")}
            className={`${inputBase} appearance-none cursor-pointer`}
          >
            <option value="" disabled className="bg-[#111]">Select your sector</option>
            {INDUSTRIES.map(({ name }) => (
              <option key={name} value={name} className="bg-[#111]">{name}</option>
            ))}
            <option value="Other" className="bg-[#111]">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>Email address <span className="text-brand-primary">*</span></label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@horizongroup.com"
            value={fields.email}
            onChange={set("email")}
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label htmlFor="challenge" className={labelBase}>
          Your main challenge or concern <span className="text-brand-primary">*</span>
        </label>
        <textarea
          id="challenge"
          required
          rows={5}
          placeholder="Tell us about the problem you're trying to solve, what you've already tried, or what a successful outcome looks like for you."
          value={fields.challenge}
          onChange={set("challenge")}
          className={`${inputBase} resize-none`}
        />
      </div>

      {state === "error" && (
        <p className="font-body text-sm text-red-400 -mt-1">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full font-heading font-bold text-[13px] tracking-[0.18em]
                   px-8 py-4 rounded-lg bg-brand-primary text-brand-dark
                   hover:bg-brand-primary-hover disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-200"
      >
        {state === "submitting" ? "SENDING…" : "SEND YOUR ENQUIRY"}
      </button>

      <div className="flex items-center gap-4 py-1">
        <div className="flex-1 h-px bg-white/10" />
        <span className="font-body text-xs text-white/25 shrink-0">or</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <Link
        href={CALENDAR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-3 font-heading font-bold
                   text-[13px] tracking-[0.16em]
                   px-8 py-4 rounded-lg border border-white/15 text-white/60
                   hover:border-brand-primary/60 hover:text-white/90 transition-all duration-200"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <rect x="1" y="2.5" width="14" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M1 6.5h14" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5 1v3M11 1v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        BOOK A MEETING YOURSELF
      </Link>
    </form>
  );
}
