import { SITE } from "../data/site";

export function MapEmbed({ className }: { className?: string }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    SITE.mapQuery
  )}&z=15&output=embed`;
  return (
    <div
      className={
        "overflow-hidden rounded-sm border border-gold/20 " + (className ?? "")
      }
    >
      <iframe
        title="ManScape Texas location map"
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[320px] w-full grayscale-[0.4] contrast-110"
        style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
      />
    </div>
  );
}
