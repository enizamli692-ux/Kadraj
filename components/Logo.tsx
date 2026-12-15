import Link from "next/link";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="KADRAJ — ana sayfa" className="focus-ring flex items-center gap-2 rounded">
      <svg width="34" height="40" viewBox="0 0 42 48" aria-hidden="true">
        <defs>
          <linearGradient id="kg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E0233C" />
            <stop offset="1" stopColor="#7A0F1E" />
          </linearGradient>
        </defs>
        <rect x="2" y="4" width="36" height="40" rx="7" fill="url(#kg)" />
        <path d="M2 16h6M2 32h6M32 16h6M32 32h6" stroke="#E8B04B" strokeWidth="3" strokeLinecap="round" />
        <path d="M17 18.5v11l9-5.5z" fill="#fff" />
      </svg>
      {!compact && (
        <span className="text-[20px] font-black tracking-[1.5px] leading-none">
          KADRAJ
        </span>
      )}
    </Link>
  );
}
