import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-center overflow-hidden pt-24">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(201,162,75,0.12),transparent_55%)]" />
      <div className="relative mx-auto w-full max-w-4xl px-5 py-16 text-center sm:px-8">
        <Reveal>
          <Eyebrow centered className="mb-6">
            {eyebrow}
          </Eyebrow>
          <h1 className="font-display text-5xl font-600 uppercase leading-[0.95] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {intro && (
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">
              {intro}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
