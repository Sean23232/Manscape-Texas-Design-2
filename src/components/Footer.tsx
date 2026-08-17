import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { Logo } from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
} from "./icons";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Hair Removal Options", to: "/hair-removal" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Refined men's grooming, full-body hair removal, and advanced
              skincare in McKinney, Texas. Precision, discretion, comfort.
            </p>
            <div className="flex gap-3">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ManScape Texas on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:border-gold hover:bg-gold hover:text-ink"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ManScape Texas on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-all hover:border-gold hover:bg-gold hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-500 uppercase tracking-[0.2em] text-gold">
              Visit &amp; Contact
            </h3>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(SITE.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-cream/70 transition-colors hover:text-cream"
            >
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {SITE.address.line1}, {SITE.address.line2}
                <br />
                {SITE.address.city}
              </span>
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="flex items-center gap-3 text-sm text-cream/70 transition-colors hover:text-cream"
            >
              <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
              {SITE.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 text-sm text-cream/70 transition-colors hover:text-cream"
            >
              <MailIcon className="h-4 w-4 shrink-0 text-gold" />
              {SITE.email}
            </a>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-500 uppercase tracking-[0.2em] text-gold">
              Hours
            </h3>
            <ul className="space-y-2 text-sm">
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
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-500 uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-cream/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block rounded-sm border border-gold bg-gold px-5 py-2.5 font-display text-xs font-500 uppercase tracking-[0.12em] text-ink transition-all hover:bg-transparent hover:text-gold"
            >
              Request Appointment
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} ManScape Texas. All rights
            reserved.
          </p>
          <p className="text-xs text-cream/40">
            Walk-ins welcome 11:00 AM – 2:00 PM · Appointments take priority.
          </p>
        </div>
      </div>
    </footer>
  );
}
