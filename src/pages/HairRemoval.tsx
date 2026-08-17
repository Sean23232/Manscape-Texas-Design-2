import { useState } from "react";
import { SITE } from "../data/site";
import { SERVICE_MENU, ADD_ONS, FAQ } from "../data/services";
import { useMeta } from "../components/useTitle";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { ContactStrip } from "../components/ContactStrip";
import { ClockIcon } from "../components/icons";
import { cn } from "../utils/cn";
import { IMAGES } from "../assets";

function StickyRequest() {
  return (
    <a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-4 z-30 hidden rounded-sm border border-gold bg-gold px-6 py-3.5 font-display text-sm font-500 uppercase tracking-[0.12em] text-ink shadow-[0_0_30px_rgba(201,162,75,0.35)] transition-all hover:bg-transparent hover:text-gold lg:bottom-8 lg:block"
    >
      Request Appointment
    </a>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/8 border-y border-white/8">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-display text-lg font-500 uppercase tracking-wide text-cream">
                {item.q}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-transform duration-300",
                  isOpen && "rotate-45"
                )}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            <div
              className={cn(
                "grid overflow-hidden transition-all duration-500",
                isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl text-base leading-relaxed text-cream/65">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HairRemoval() {
  useMeta(
    "Hair Removal Options | ManScape Texas — McKinney, TX",
    "Explore ManScape Texas hair removal options for men — face, body, and full body packages, plus facials and body treatments. By appointment in McKinney, TX."
  );

  return (
    <>
      <PageHero
        eyebrow="Precision Grooming"
        title="Hair Removal Options"
        intro="Every service is performed with refined technique for smooth, precise, and consistent results — tailored to your body, your comfort, and your goals."
        image={IMAGES.servicesHero}
        imageAlt="Moody macro texture with warm gold light representing men's grooming precision"
      />

      <StickyRequest />

      {/* MENU */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="mb-12 rounded-sm border border-gold/20 bg-graphite/40 p-6 text-center">
            <p className="text-sm leading-relaxed text-cream/70">
              <span className="font-display uppercase tracking-[0.15em] text-gold">
                Please note:
              </span>{" "}
              All services are by appointment only. Same-day requests welcome via
              text. Service times are approximate and tailored to each client.
              Prices marked{" "}
              <span className="font-mono text-gold">[$XX]</span> will be
              confirmed at booking.
            </p>
          </Reveal>

          <div className="space-y-16">
            {SERVICE_MENU.map((cat) => (
              <Reveal key={cat.id}>
                <div>
                  <div className="mb-8">
                    <Eyebrow className="mb-4">{cat.title}</Eyebrow>
                    <h2 className="font-display text-3xl font-500 uppercase tracking-wide text-cream sm:text-4xl">
                      {cat.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base text-cream/60">
                      {cat.intro}
                    </p>
                  </div>
                  <ul className="space-y-4">
                    {cat.services.map((s) => (
                      <li
                        key={s.name}
                        className="group flex flex-col gap-3 rounded-sm border border-white/8 bg-graphite/40 p-6 transition-all duration-300 hover:border-gold/40 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="font-display text-xl font-500 uppercase tracking-wide text-cream">
                              {s.name}
                            </h3>
                            {s.duration && (
                              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-gold/70">
                                <ClockIcon className="h-3.5 w-3.5" />
                                {s.duration}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/60">
                            {s.description}
                          </p>
                        </div>
                        <div className="shrink-0 sm:text-right">
                          <span className="font-display text-2xl font-500 text-gold">
                            {s.price}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="bg-charcoal py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="mb-12 text-center">
            <Eyebrow centered className="mb-5">
              Elevate Your Visit
            </Eyebrow>
            <h2 className="font-display text-3xl font-500 uppercase tracking-wide text-cream sm:text-4xl">
              Related Treatments &amp; Add-Ons
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-cream/60">
              Round out your appointment with a facial, body treatment, or beard
              detail for a complete, head-to-toe reset.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {ADD_ONS.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <div className="flex h-full flex-col rounded-sm border border-white/8 bg-graphite/50 p-7 transition-all duration-300 hover:border-gold/40">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-500 uppercase tracking-wide text-cream">
                      {s.name}
                    </h3>
                    <span className="font-display text-lg text-gold">
                      {s.price}
                    </span>
                  </div>
                  {s.duration && (
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-gold/70">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {s.duration}
                    </span>
                  )}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/60">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="mb-12 text-center">
            <Eyebrow centered className="mb-5">
              Good to Know
            </Eyebrow>
            <h2 className="font-display text-3xl font-500 uppercase tracking-wide text-cream sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
