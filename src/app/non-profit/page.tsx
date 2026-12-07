import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Non-Profit & Not-for-Profit — First Nations Digital",
  description: "Production-grade software and AI for mission-driven organisations — at rates built around your budget, not ours.",
};

const OFFERS = [
  {
    eyebrow: "Proof of Concept",
    title: "Free 40-hour POC implementation.",
    body: "We build a working proof of concept for your most pressing problem at zero cost. Forty focused hours from a senior engineer — real output, not a slide deck. You own everything we produce.",
  },
  {
    eyebrow: "Discovery Workshop",
    title: "Free discovery workshop.",
    body: "A structured half-day session to map your workflows, surface your biggest operational challenges, and define exactly where technology can help. No commitment required. No sales agenda.",
  },
  {
    eyebrow: "Ongoing Engagement",
    title: "Flexible rates built around your budget.",
    body: "We don't apply a standard commercial rate to organisations doing community work. Pricing is set around what you can sustain — with the same senior team, the same quality, and the same long-term commitment.",
  },
];

const USE_CASES = [
  "Donor CRM and contribution management",
  "Grant tracking and compliance reporting",
  "Volunteer coordination and scheduling",
  "Impact measurement dashboards",
  "Accessible public-facing websites",
  "Member management platforms",
  "Third-party integrations (Xero, Salesforce, and more)",
  "AI-assisted reporting and administration",
];

const WHY_ITEMS = [
  {
    heading: "Same senior team.",
    body: "The engineers who scope your project are the ones who build it. We don't have a commercial team and a community team — there's one team, and you get it.",
  },
  {
    heading: "Long-term thinking.",
    body: "We're not interested in finishing a project and moving on. We build relationships, not transactions — especially with organisations whose work outlasts any single initiative.",
  },
  {
    heading: "Honest scoping.",
    body: "We'll tell you when something isn't the right fit for custom software. A solution that doesn't solve your actual problem is a liability, not an asset.",
  },
];

export default function NonProfitPage() {
  return (
    <main className="flex-1">
      <PageHero
        headline={<>Technology that serves<br />the mission, not the margin.</>}
        description="We work with non-profits, not-for-profits, charities, and mission-driven organisations at rates built around your budget — without compromising on the quality of the team or the work."
        cta={{ label: "TALK ABOUT YOUR MISSION", href: "/contact" }}
        image={{
          src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
          alt: "Community volunteers working together",
          className: "relative h-64 sm:h-80 lg:h-[520px] lg:w-[44%] shrink-0 self-center rounded-[2rem] overflow-hidden animate-hero-fade-up [animation-delay:300ms]",
        }}
      />

      <section className="bg-brand-bg-subtle py-28 lg:py-40">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-20">
          <h2 className="font-heading font-bold text-brand-dark leading-[1.05]
                         text-3xl sm:text-5xl xl:text-[3.5rem] mb-14 lg:mb-16
                         animate-hero-fade-up [animation-delay:100ms]">
            What we offer<br />mission-driven organisations.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8
                          animate-hero-fade-up [animation-delay:200ms]">
            {OFFERS.map(({ eyebrow, title, body }) => (
              <div key={title} className="bg-white rounded-2xl p-8 lg:p-10 flex flex-col gap-4">
                <p className="font-body text-xs text-brand-primary tracking-[0.2em] uppercase">
                  {eyebrow}
                </p>
                <h3 className="font-heading font-bold text-brand-dark text-xl lg:text-2xl leading-tight">
                  {title}
                </h3>
                <p className="font-body text-neutral-600 text-base leading-relaxed flex-1">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-28 lg:py-40">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-20">
          <div className="flex flex-col lg:flex-row lg:items-start gap-14 lg:gap-20 xl:gap-28">
            <div className="lg:w-[40%] shrink-0">
              <h2 className="font-heading font-bold text-white leading-[1.05]
                             text-3xl sm:text-5xl xl:text-[3.5rem] mb-8
                             animate-hero-fade-up [animation-delay:100ms]">
                What we build<br />for you.
              </h2>
              <p className="font-body text-white/55 text-lg leading-relaxed
                            animate-hero-fade-up [animation-delay:200ms]">
                We&apos;ve built for organisations managing volunteers, running grant programs,
                delivering community services, and operating on tight margins with large ambitions.
              </p>
            </div>
            <ul className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4
                           animate-hero-fade-up [animation-delay:300ms]">
              {USE_CASES.map(uc => (
                <li key={uc} className="flex items-start gap-3">
                  <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                  <span className="font-body text-white/65 text-[15px] leading-snug">{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-brand-bg-subtle py-28 lg:py-40">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 xl:gap-28 lg:items-center">

            <div className="relative h-64 sm:h-80 lg:h-[460px] lg:w-[44%] shrink-0
                            overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80"
                alt="People collaborating around a table in a community setting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
            </div>

            <div className="flex-1">
              <h2 className="font-heading font-bold text-brand-dark leading-[1.05]
                             text-3xl sm:text-5xl xl:text-[3.5rem] mb-12
                             animate-hero-fade-up [animation-delay:100ms]">
                Why work with us.
              </h2>
              <div className="flex flex-col gap-9 animate-hero-fade-up [animation-delay:200ms]">
                {WHY_ITEMS.map(({ heading, body }) => (
                  <div key={heading} className="flex flex-col lg:flex-row lg:gap-10">
                    <h3 className="font-heading font-bold text-brand-dark text-lg
                                   leading-tight lg:w-[36%] shrink-0 mb-2 lg:mb-0">
                      {heading}
                    </h3>
                    <p className="flex-1 font-body text-neutral-600 text-base leading-relaxed">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20 lg:py-24">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-20 flex flex-col sm:flex-row
                        items-start sm:items-center justify-between gap-8">
          <p className="font-heading font-bold text-white text-2xl lg:text-3xl leading-tight max-w-lg">
            Start with a free workshop — no commitment, no cost.
          </p>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 font-heading font-bold
                       text-[13px] sm:text-[14px] tracking-[0.18em]
                       px-8 py-4 rounded-md bg-brand-primary text-brand-dark
                       hover:bg-brand-primary-hover transition-all duration-300"
          >
            BOOK YOUR FREE WORKSHOP
          </Link>
        </div>
      </section>
    </main>
  );
}
