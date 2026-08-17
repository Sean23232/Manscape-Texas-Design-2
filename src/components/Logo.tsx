import { Link } from "react-router-dom";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group flex flex-col leading-none"
      aria-label="ManScape Texas — home"
    >
      <span className="font-display text-xl font-600 uppercase tracking-[0.18em] text-cream sm:text-2xl">
        Man<span className="text-gold">Scape</span>
      </span>
      <span className="mt-0.5 font-display text-[0.6rem] font-400 uppercase tracking-[0.55em] text-gold/80">
        Texas
      </span>
    </Link>
  );
}
