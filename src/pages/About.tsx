import { SITE } from "../data/site";
import { useMeta } from "../components/useTitle";
import { PageHero } from "../components/PageHero";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { Divider } from "../components/Divider";
import { Testimonials } from "../components/Testimonials";
import { IMAGES } from "../assets";

const PILLARS = [
  {
    title: "Precision",
    desc: "Meticulous, refined technique. Nothing rushed, nothing missed.",
  },
  {
    title: "Discretion",
    desc: "A private, judgment-free space where your comfort comes first.",
  },
  {
    title: "Comfort",
    desc: "Calm lighting, quiet atmosphere, and care at every step.",
  },
  {
    title: "Consistency",
    desc: "Dependable, repeatable results you can count on, every visit.",
  },
];

export default function About() {
  useMeta(
    "About Us | ManScape Texas — Men's Grooming in McKinney, TX",
    "Meet ManScape Texas — licensed, experienced men's grooming professionals in McKinney, TX. Precision, discretion, comfort, and consistency in every treatment."
  );

  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About ManScape Texas"
        intro="A boutique men's grooming retreat built on skill, discretion, and genuine care — where every client leaves sharper, smoother, and more confident."
        image={IMAGES.about}
        imageAlt="Refined men's grooming tools and skincare products arranged on a dark surface"
      />

      {/* FOUNDER STORY */}
      <section className="bg-charcoal py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-sm border border-gold/20" />
              <img
                src={IMAGES.about}
                alt="Professional men's grooming and skincare tools in moody lighting"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
              <div className="absolute -bottom-5 -right-5 hidden rounded-sm border border-gold/40 bg-ink/90 px-6 py-4 text-center backdrop-blur sm:block">
                <p className="font-display text-3xl font-600 text-gold">ASCP</p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/70">
                  Certified Member
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <Eyebrow className="mb-5">Meet Your Specialist</Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase leading-tight tracking-wide text-cream sm:text-5xl">
              Skill You Can <span className="text-gold">Trust</span>
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-cream/70">
              <p>
                ManScape Texas was founded by Marilu, a licensed, ASCP-certified
                professional with years of hands-on experience in men's grooming
                and skincare. Her work is defined by an eye for detail and a deep
                respect for every client who walks through the door.
              </p>
              <p>
                {/* Space reserved for Marilu's full bio — experience, credentials, philosophy. */}
                Whether it's your first visit or your fiftieth, you'll be met with
                the same professionalism, warmth, and precision that keeps clients
                coming back for years.
              </p>
            </div>
            <div className="mt-9">
              <Button href={SITE.bookingUrl} external>
                Schedule Appointment
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Divider />

      {/* PASSION FULL */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <Eyebrow centered className="mb-5">
              Our Craft
            </Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
              Our Passion for ManScaping
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-cream/70">
              <p>
                At ManScape Texas, we're passionate about helping men look and
                feel their best. Our highly trained, licensed professionals work
                with all body types and every age group — no matter where you're
                starting from, you're always welcome here.
              </p>
              <p>
                We believe grooming isn't vanity; it's part of an essential
                self-care routine. Taking care of how you look is taking care of
                how you feel. That's why your physical appearance is our top
                priority — and why we bring precision, discretion, and genuine
                care to every single treatment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-charcoal py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-14 text-center">
            <Eyebrow centered className="mb-5">
              What We Stand For
            </Eyebrow>
            <h2 className="font-display text-4xl font-500 uppercase tracking-wide text-cream sm:text-5xl">
              Our Pillars
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="h-full rounded-sm border border-white/8 bg-graphite/50 p-8 text-center transition-all duration-500 hover:border-gold/40">
                  <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 font-display text-lg font-600 text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-500 uppercase tracking-wide text-cream">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials limit={3} heading="In Their Words" />
    </>
  );
}
