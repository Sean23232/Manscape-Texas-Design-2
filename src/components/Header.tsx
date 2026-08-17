import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../utils/cn";
import { SITE } from "../data/site";
import { Logo } from "./Logo";
import { PhoneIcon } from "./icons";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Hair Removal Options", to: "/hair-removal" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-gold/15 bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8",
          scrolled ? "h-16" : "h-20 sm:h-24"
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-active={pathname === item.to}
              className="nav-link font-display text-sm font-400 uppercase tracking-[0.15em] text-cream/80 transition-colors hover:text-cream"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-center gap-2 font-display text-sm uppercase tracking-[0.12em] text-cream/80 transition-colors hover:text-gold"
          >
            <PhoneIcon className="h-4 w-4 text-gold" />
            Call or Text
          </a>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-gold bg-gold px-5 py-2.5 font-display text-sm font-500 uppercase tracking-[0.12em] text-ink transition-all duration-300 hover:bg-transparent hover:text-gold hover:shadow-[0_0_24px_rgba(201,162,75,0.3)]"
          >
            Request Appointment
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={cn(
              "h-0.5 w-7 bg-gold transition-all duration-300",
              open && "translate-y-2 rotate-45"
            )}
          />
          <span
            className={cn(
              "h-0.5 w-7 bg-gold transition-all duration-300",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "h-0.5 w-7 bg-gold transition-all duration-300",
              open && "-translate-y-2 -rotate-45"
            )}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-ink/98 backdrop-blur-lg transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav
          className="flex flex-1 flex-col justify-center gap-2 px-8"
          aria-label="Mobile"
        >
          {NAV.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "border-b border-white/5 py-4 font-display text-2xl uppercase tracking-[0.1em] transition-colors",
                pathname === item.to ? "text-gold" : "text-cream hover:text-gold"
              )}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 rounded-sm bg-gold py-4 text-center font-display text-lg font-500 uppercase tracking-[0.12em] text-ink"
          >
            Request Your Appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
