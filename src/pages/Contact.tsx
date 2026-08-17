import { useState, type FormEvent } from "react";
import { SITE } from "../data/site";
import { useMeta } from "../components/useTitle";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { MapEmbed } from "../components/MapEmbed";
import {
  PhoneIcon,
  MessageIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  CalendarIcon,
} from "../components/icons";

const FIELD =
  "w-full rounded-sm border border-white/12 bg-graphite/60 px-4 py-3 text-cream placeholder:text-cream/35 transition-colors focus:border-gold focus:outline-none";
const LABEL =
  "mb-2 block font-display text-xs font-500 uppercase tracking-[0.15em] text-cream/70";

export default function Contact() {
  useMeta(
    "Contact | ManScape Texas — McKinney, TX",
    "Contact ManScape Texas in McKinney, TX. Call or text 877.800.TRIM, send a message, or request your appointment. Hours, location, and directions inside."
  );

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal pt-32 pb-16 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,162,75,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <Eyebrow centered className="mb-6">
              Get in Touch
            </Eyebrow>
            <h1 className="font-display text-5xl font-600 uppercase leading-[0.95] tracking-tight text-cream sm:text-6xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
              Questions about a service, pricing, or booking? Reach out — we're
              happy to help you plan your visit.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MAIN */}
      <section className="bg-ink py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          {/* FORM */}
          <Reveal>
            <h2 className="font-display text-2xl font-500 uppercase tracking-wide text-cream">
              Send a Message
            </h2>
            <div className="mt-6 h-px w-16 bg-gold" />

            {sent ? (
              <div className="mt-8 rounded-sm border border-gold/40 bg-graphite/50 p-10 text-center">
                <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <h3 className="font-display text-2xl font-500 uppercase tracking-wide text-cream">
                  Message Sent
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-cream/65">
                  Thank you for reaching out. We'll get back to you shortly. For
                  a faster response, feel free to call or text us anytime.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 font-display text-sm uppercase tracking-[0.15em] text-gold underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className={LABEL}>
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      className={FIELD}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className={LABEL}>
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      autoComplete="family-name"
                      className={FIELD}
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className={LABEL}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={FIELD}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={LABEL}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={FIELD}
                    placeholder="(469) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="message" className={LABEL}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={FIELD}
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold bg-gold px-8 py-4 font-display text-sm font-500 uppercase tracking-[0.12em] text-ink transition-all duration-300 hover:bg-transparent hover:text-gold hover:shadow-[0_0_30px_rgba(201,162,75,0.25)] sm:w-auto"
                >
                  Send Message
                  <span className="transition-transform group-hover:translate-x-1">
                    &#8594;
                  </span>
                </button>
              </form>
            )}
          </Reveal>

          {/* INFO */}
          <Reveal delay={150}>
            <h2 className="font-display text-2xl font-500 uppercase tracking-wide text-cream">
              Studio Info
            </h2>
            <div className="mt-6 h-px w-16 bg-gold" />

            <div className="mt-8 space-y-6">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(SITE.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-cream/75 transition-colors hover:text-cream"
              >
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  {SITE.address.line1}, {SITE.address.line2}
                  <br />
                  {SITE.address.city}
                </span>
              </a>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="flex items-center gap-4 text-cream/75 transition-colors hover:text-cream"
              >
                <PhoneIcon className="h-5 w-5 shrink-0 text-gold" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-4 text-cream/75 transition-colors hover:text-cream"
              >
                <MailIcon className="h-5 w-5 shrink-0 text-gold" />
                {SITE.email}
              </a>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-5 py-3 font-display text-xs font-500 uppercase tracking-[0.12em] text-gold transition-all hover:bg-gold hover:text-ink"
              >
                <PhoneIcon className="h-4 w-4" /> Call
              </a>
              <a
                href={`sms:${SITE.phoneSms}`}
                className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-5 py-3 font-display text-xs font-500 uppercase tracking-[0.12em] text-gold transition-all hover:bg-gold hover:text-ink"
              >
                <MessageIcon className="h-4 w-4" /> Text
              </a>
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 font-display text-xs font-500 uppercase tracking-[0.12em] text-ink transition-all hover:bg-transparent hover:text-gold hover:ring-1 hover:ring-gold"
              >
                <CalendarIcon className="h-4 w-4" /> Book
              </a>
            </div>

            {/* HOURS */}
            <div className="mt-10 rounded-sm border border-white/8 bg-graphite/50 p-6">
              <h3 className="flex items-center gap-2 font-display text-sm font-500 uppercase tracking-[0.15em] text-gold">
                <ClockIcon className="h-4 w-4" /> Hours
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {SITE.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-4 text-cream/70"
                  >
                    <span>{h.day}</span>
                    <span
                      className={
                        h.time === "Closed" ? "text-cream/40" : "text-cream/90"
                      }
                    >
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-white/8 pt-4 text-xs leading-relaxed text-cream/50">
                We accept walk-ins from 11:00 AM to 2:00 PM. However,
                appointments take priority.
              </p>
            </div>
          </Reveal>
        </div>

        {/* MAP */}
        <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
          <Reveal>
            <MapEmbed className="h-[400px]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
