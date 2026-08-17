import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { useMeta } from "../components/useTitle";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { Divider } from "../components/Divider";
import { Testimonials } from "../components/Testimonials";
import { ContactStrip } from "../components/ContactStrip";
import { IMAGES } from "../assets";

const SERVICE_CARDS = [
  {
    icon: "M12 2C7 7 7 12 7 14a5 5 0 0 0 10 0c0-2 0-7-5-12z",
    name: "Full Body Hair Removal",
    desc: "Head-to-toe smoothness with refined, precise technique.",
  },
  {
    icon: "M4 12h16M4 6h16M4 18h10",
    name: "Targeted Body Treatments",
    desc: "Chest, back, shoulders, arms & legs — tailored to you.",
  },
  {
    icon: "M12 3a9 9 0 1 0 9 9M12 3v9l6 3",
    name: "Facials & Skincare",
    desc: "Advanced, deep-cleansing treatments built for men's skin.",
  },
  {
    icon: "M4 20c2-6 5-9 8-9s6 3 8 9M12 3v4",
    name: "Beard Care & Detailing",
    desc: "Line-up, conditioning and shaping for a sharp finish.",
  },
  {
    icon: "M6 20V10M12 20V4M18 20v-6",
    name: "Manicure & Pedicure",
    desc: "Clean, well-kept hands and feet — the finishing detail.",
  },
  {
    icon: "M12 2l2.4 7.4H22l-6 4.5 2.3 7.1L12 16.6 5.7 21l2.3-7.1-6-4.5h7.6z",
    name: "Full Body Packages",
    desc: "Comprehensive grooming, curated into one complete visit.",
  },
];

export default function Home() {
  useMeta(
    "ManScape Texas | Refined Men's Grooming in McKinney, TX",
    "The destination for refined men's grooming in North Texas — full body hair removal, targeted body treatments and advanced skincare in McKinney, TX. Book your appointment today."
  );

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="Confident, well-groomed man with a towel around his neck in moody lighting"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-32 sm:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-6">Body. Skin. Nails.</Eyebrow>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="text-shadow-lg font-display text-5xl font-600 uppercase leading-[0.95] tracking-tight text-cream sm:text-6xl lg:text-7xl">
                The destination for refined{" "}
                <span className="text-gold">men's grooming</span> in North Texas.
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/75">
                Conveniently located in McKinney, minutes from Sam Rayburn
                Tollway and Stacy Road. Full body hair removal, targeted body
                treatments, and advanced skincare — performed with refined
                technique for precise, consistent results.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={SITE.bookingUrl} external size="lg">
                  Schedule Appointment
                </Button>
                <Link
                  to="/hair-removal"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-cream/25 px-8 py-4 font-display text-sm font-500 uppercase tracking-[0.12em] text-cream transition-all hover:border-gold hover:text-gold"
                >
                  View Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold/60 lg:flex">
          <span className="font-display text-[0.65rem] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* MORE THAN A TREATMENT */}
      <section className="bg-charcoal py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <Eyebrow className="mb-5">The Experience</Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase leading-tight tracking-wide text-cream sm:text-5xl">
              More Than a Treatment —{" "}
              <span className="text-gold">It's a Moment to Unwind</span>
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-cream/70">
              <p>
                Soft lighting. Quiet calm. The treatment begins the moment you
                arrive. Step away from the noise of the day and into a space
                built entirely around you.
              </p>
              <p>
                This isn't just grooming — it's your time to relax, recharge,
                and reset. Every detail is considered so you can leave feeling
                sharp, confident, and completely at ease.
              </p>
            </div>
            <div className="mt-9">
              <Button href={SITE.bookingUrl} external>
                Schedule Appointment
              </Button>
            </div>
          </Reveal>

          <Reveal delay={150} className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-sm border border-gold/20" />
              <img
                src={IMAGES.unwind}
                alt="Ambient men's spa treatment room with candlelight and warm gold lighting"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Divider />

      {/* SERVICES PREVIEW */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow centered className="mb-5">
              By Appointment
            </Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
              Men's Grooming &amp; Skin Treatment Menu
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/60">
              Services are by appointment only; same-day requests via text.
              Service times are approximate and tailored to each client.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <Link
                  to="/hair-removal"
                  className="group flex h-full flex-col rounded-sm border border-white/8 bg-graphite/50 p-8 transition-all duration-500 hover:border-gold/40 hover:bg-graphite hover:shadow-[0_0_40px_rgba(201,162,75,0.08)]"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={s.icon} />
                    </svg>
                  </span>
                  <h3 className="font-display text-xl font-500 uppercase tracking-wide text-cream">
                    {s.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/60">
                    {s.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.15em] text-gold">
                    Explore
                    <span className="transition-transform group-hover:translate-x-1">
                      &#8594;
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Button href={SITE.bookingUrl} external size="lg">
              Schedule Appointment
            </Button>
          </Reveal>
        </div>
      </section>

      {/* COMING SOON */}
      <section className="bg-ink pb-20 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-sm border border-gold/40 bg-gradient-to-r from-graphite via-charcoal to-graphite p-8 text-center shadow-[0_0_50px_rgba(201,162,75,0.1)] sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(201,162,75,0.18),transparent_60%)]" />
              <div className="relative">
                <span className="inline-block rounded-full border border-gold/50 px-4 py-1 font-display text-[0.65rem] uppercase tracking-[0.3em] text-gold">
                  Coming Soon
                </span>
                <h3 className="mt-5 font-display text-3xl font-500 uppercase tracking-wide text-cream sm:text-4xl">
                  Men's Hair System
                </h3>
                <p className="mt-3 font-serif text-xl italic text-gold/90">
                  Hair Piece Installation
                </p>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/60">
                  A discreet, natural-looking solution designed and fitted with
                  the same precision you expect from ManScape Texas. Ask us to be
                  notified when it launches.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Divider />

      {/* PASSION STRIP */}
      <section className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <Eyebrow centered className="mb-5">
              Our Craft
            </Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
              Our Passion for ManScaping
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/70">
              Our highly trained, licensed professionals work with all body types
              and every age group. We believe ManScape Texas is part of an
              essential self-care routine — because your physical appearance is
              our top priority. We treat every client with the discretion,
              respect, and precision they deserve.
            </p>
            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 px-8 py-4 font-display text-sm font-500 uppercase tracking-[0.12em] text-gold transition-all hover:bg-gold hover:text-ink"
              >
                Learn More
                <span>&#8594;</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials limit={3} />

      <ContactStrip />
    </>
  );
}
