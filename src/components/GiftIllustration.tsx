import { twGiftIllustration } from "@/styles/GiftIllustration";
export function GiftIllustration() {
  return (
    <svg className={twGiftIllustration} viewBox="0 0 160 160" role="img" aria-label="Gift box">
      <circle cx="80" cy="84" r="68" fill="#EAF2FF" />
      <g fill="#D4AF37" opacity="0.9">
        <path d="M26 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M134 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M138 104l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
      </g>
      <rect x="38" y="78" width="84" height="56" rx="6" fill="#103A62" />
      <rect x="32" y="62" width="96" height="22" rx="5" fill="#0B2B4A" />
      <rect x="72" y="62" width="16" height="72" fill="#D4AF37" />
      <rect x="38" y="84" width="84" height="5" fill="#0B2B4A" opacity="0.35" />
      <path d="M80 62c-6-14-24-22-30-12-5 9 12 13 30 12z" fill="none" stroke="#D4AF37" strokeWidth="7" strokeLinejoin="round" />
      <path d="M80 62c6-14 24-22 30-12 5 9-12 13-30 12z" fill="none" stroke="#D4AF37" strokeWidth="7" strokeLinejoin="round" />
      <circle cx="80" cy="62" r="6" fill="#F3D77A" />
    </svg>
  );
}
