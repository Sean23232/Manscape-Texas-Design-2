import { SITE } from "../data/site";
import { PhoneIcon, MessageIcon, CalendarIcon } from "./icons";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/20 bg-ink/95 backdrop-blur-md lg:hidden">
      <a
        href={`tel:${SITE.phoneTel}`}
        className="flex flex-col items-center gap-1 py-3 text-cream/85 transition-colors active:bg-white/5"
      >
        <PhoneIcon className="h-5 w-5 text-gold" />
        <span className="font-display text-[0.65rem] uppercase tracking-[0.15em]">
          Call
        </span>
      </a>
      <a
        href={`sms:${SITE.phoneSms}`}
        className="flex flex-col items-center gap-1 border-x border-white/5 py-3 text-cream/85 transition-colors active:bg-white/5"
      >
        <MessageIcon className="h-5 w-5 text-gold" />
        <span className="font-display text-[0.65rem] uppercase tracking-[0.15em]">
          Text
        </span>
      </a>
      <a
        href={SITE.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 bg-gold py-3 text-ink"
      >
        <CalendarIcon className="h-5 w-5" />
        <span className="font-display text-[0.65rem] font-600 uppercase tracking-[0.15em]">
          Book
        </span>
      </a>
    </div>
  );
}
