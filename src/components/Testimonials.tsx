import { useEffect, useState } from "react";
import { TESTIMONIALS, type Testimonial } from "../data/testimonials";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { QuoteIcon } from "./icons";
import { cn } from "../utils/cn";

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-sm border border-white/8 bg-graphite/60 p-8 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(201,162,75,0.08)]">
      <QuoteIcon className="mb-5 h-8 w-8 text-gold/80" />
      <blockquote className="flex-1 font-serif text-lg leading-relaxed text-cream/90">
        "{t.quote}"
      </blockquote>
      <figcaption className="mt-6 border-t border-white/8 pt-5">
        <p className="font-display text-sm font-500 uppercase tracking-[0.12em] text-cream">
          {t.name}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.15em] text-gold/80">
          {t.detail}
        </p>
      </figcaption>
    </figure>
  );
}

export function Testimonials({
  limit,
  heading = "What Our Clients Say",
}: {
  limit?: number;
  heading?: string;
}) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-14 text-center">
          <Eyebrow centered className="mb-5">
            Trusted by Texas Men
          </Eyebrow>
          <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
            {heading}
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <Card t={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Mobile-friendly single carousel variant (optional use).
export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setI((v) => (v + 1) % TESTIMONIALS.length),
      6000
    );
    return () => clearInterval(id);
  }, []);
  return (
    <div className="mx-auto max-w-2xl">
      <Card t={TESTIMONIALS[i]} />
      <div className="mt-6 flex justify-center gap-2">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Show testimonial ${idx + 1}`}
            onClick={() => setI(idx)}
            className={cn(
              "h-2 rounded-full transition-all",
              idx === i ? "w-8 bg-gold" : "w-2 bg-white/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}
