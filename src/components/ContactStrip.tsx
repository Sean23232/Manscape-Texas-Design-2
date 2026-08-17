import { SITE } from "../data/site";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { PhoneIcon, MessageIcon } from "./icons";

export function ContactStrip() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,162,75,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow centered className="mb-5">
            We're Here to Help
          </Eyebrow>
          <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
            Have a Question?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/70">
            Contact us today to learn more about our full line of services.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="group inline-flex items-center gap-2.5 rounded-sm bg-gold px-7 py-4 font-display text-sm font-500 uppercase tracking-[0.12em] text-ink transition-all hover:bg-transparent hover:text-gold hover:shadow-[0_0_30px_rgba(201,162,75,0.25)] hover:ring-1 hover:ring-gold"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Us
            </a>
            <a
              href={`sms:${SITE.phoneSms}`}
              className="inline-flex items-center gap-2.5 rounded-sm border border-gold/60 px-7 py-4 font-display text-sm font-500 uppercase tracking-[0.12em] text-gold transition-all hover:border-gold hover:bg-gold hover:text-ink"
            >
              <MessageIcon className="h-4 w-4" />
              Text Us
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-cream/50">
            We accept walk-ins from 11:00 AM to 2:00 PM. However, appointments
            take priority.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
