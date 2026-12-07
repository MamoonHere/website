import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact — First Nations Digital",
  description: "Tell us about your project. We'll come back with a clear path forward — usually within one business day.",
};

const STEPS = [
  {
    n: "01",
    heading: "We review your message.",
    body: "Usually the same day during business hours. We read every enquiry personally — no ticketing system, no auto-replies.",
  },
  {
    n: "02",
    heading: "We reach out.",
    body: "A short call or message to understand your situation clearly before we say anything about solutions.",
  },
  {
    n: "03",
    heading: "We propose a path forward.",
    body: "A concrete recommendation — no jargon, no pressure. If we're not the right fit, we'll tell you that too.",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <section className="pt-24 pb-28 lg:pt-32 lg:pb-40">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-20">
          <div className="flex flex-col lg:flex-row lg:gap-20 xl:gap-28">

            <div className="lg:w-[42%] xl:w-[44%] shrink-0 mb-16 lg:mb-0">
              <p className="font-body text-xs text-brand-primary tracking-[0.22em] uppercase mb-6
                            animate-hero-fade-up [animation-delay:50ms]">
                Get In Touch
              </p>
              <h1 className="font-heading font-bold text-white leading-[0.95]
                             text-5xl sm:text-6xl xl:text-[4.5rem]
                             mb-8 animate-hero-fade-up [animation-delay:100ms]">
                Tell us what<br />you&apos;re building.
              </h1>
              <p className="font-body text-white/55 text-lg leading-relaxed max-w-md mb-14
                            animate-hero-fade-up [animation-delay:200ms]">
                No pitch. No pressure. Just an honest conversation about whether we&apos;re
                the right fit — and what a path forward could look like.
              </p>

              <div className="flex flex-col gap-9 mb-14 animate-hero-fade-up [animation-delay:300ms]">
                {STEPS.map(({ n, heading, body }) => (
                  <div key={n} className="flex gap-5">
                    <span className="font-heading font-bold text-brand-primary/40 text-sm
                                     tracking-widest mt-0.5 shrink-0 w-7">
                      {n}
                    </span>
                    <div>
                      <p className="font-heading font-bold text-white text-base mb-1.5">{heading}</p>
                      <p className="font-body text-white/50 text-sm leading-relaxed">{body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.07] pt-10 animate-hero-fade-up [animation-delay:400ms]">
                <p className="font-body text-white/35 text-sm leading-relaxed max-w-sm">
                  A non-profit or education institution?{" "}
                  <Link
                    href="/#social-impact"
                    className="text-brand-primary hover:text-brand-primary-hover transition-colors duration-200"
                  >
                    We have dedicated community rates.
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex-1 animate-hero-fade-up [animation-delay:200ms]">
              <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 lg:p-10">
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
