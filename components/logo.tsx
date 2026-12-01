import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981]"
    >
      <img
        src="/logo.png"
        alt="ESIM PRO"
        width={882}
        height={194}
        className={compact ? "h-8 w-auto" : "h-10 w-auto sm:h-11"}
      />
    </Link>
  );
}
