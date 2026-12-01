import type { ReactNode } from "react";

export function PaymentMarks({ label }: { label: string }) {
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label={label}>
      <li>
        <VisaMark />
      </li>
      <li>
        <MastercardMark />
      </li>
      <li>
        <ApplePayMark />
      </li>
      <li>
        <GooglePayMark />
      </li>
    </ul>
  );
}

function Badge({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className="inline-flex h-8 items-center justify-center rounded-md bg-[#F8FAFC] px-2.5"
    >
      {children}
    </span>
  );
}

function VisaMark() {
  return (
    <Badge label="Visa">
      <svg viewBox="0 0 64 22" className="h-4 w-12" aria-hidden="true">
        <text x="0" y="18" fill="#1A1F71" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" fontStyle="italic" letterSpacing="-0.5">
          VISA
        </text>
      </svg>
    </Badge>
  );
}

function MastercardMark() {
  return (
    <Badge label="Mastercard">
      <svg viewBox="0 0 44 28" className="h-5 w-8" aria-hidden="true">
        <circle cx="16" cy="14" r="10" fill="#EB001B" />
        <circle cx="28" cy="14" r="10" fill="#F79E1B" />
        <path d="M22 6.6a10 10 0 0 1 0 14.8 10 10 0 0 1 0-14.8z" fill="#FF5F00" />
      </svg>
    </Badge>
  );
}

function ApplePayMark() {
  return (
    <Badge label="Apple Pay">
      <svg viewBox="0 0 78 24" className="h-4 w-16" aria-hidden="true">
        <path
          fill="#111"
          d="M8.2 7.2c.5-.6.8-1.4.7-2.2-.7 0-1.6.5-2.1 1.1-.4.5-.8 1.4-.7 2.2.8.1 1.6-.4 2.1-1.1zm.7 1.1c-1.2-.1-2.2.7-2.7.7s-1.4-.6-2.4-.6c-1.2 0-2.4.7-3 1.8-1.3 2.2-.3 5.5.9 7.3.6.9 1.3 1.9 2.3 1.8.9 0 1.2-.6 2.3-.6s1.4.6 2.4.6 1.6-.9 2.2-1.8c.7-1 1-2 1-2.1-.1 0-1.9-.7-1.9-2.9 0-1.8 1.5-2.7 1.5-2.7-.8-1.2-2.1-1.4-2.6-1.5z"
        />
        <text x="20" y="16.5" fill="#111" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="600">
          Pay
        </text>
      </svg>
    </Badge>
  );
}

function GooglePayMark() {
  return (
    <Badge label="Google Pay">
      <svg viewBox="0 0 78 24" className="h-4 w-16" aria-hidden="true">
        <path fill="#4285F4" d="M11.6 12.2v3.3h4.6c-.2 1.1-1.3 3.2-4.6 3.2-2.8 0-5-2.3-5-5.1s2.2-5.1 5-5.1c1.6 0 2.6.7 3.2 1.3l2.2-2.1C15.8 6.5 14 5.6 11.6 5.6 7.5 5.6 4.2 8.9 4.2 13s3.3 7.4 7.4 7.4c4.3 0 7.1-3 7.1-7.2 0-.5 0-.9-.1-1.2H11.6z" />
        <path fill="#EA4335" d="M11.6 15.5v-3.3h7.1c.1.4.1.8.1 1.2 0 4.2-2.8 7.2-7.1 7.2v-5.1z" opacity="0" />
        <text x="26" y="16.5" fill="#3C4043" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="600">
          Pay
        </text>
      </svg>
    </Badge>
  );
}
