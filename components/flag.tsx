const shell = "h-full w-full";

export function Flag({ id, className = "h-8 w-11" }: { id: string; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden rounded-md shadow-sm ring-1 ring-black/10 ${className}`} aria-hidden="true">
      <FlagSvg id={id} />
    </span>
  );
}

function FlagSvg({ id }: { id: string }) {
  switch (id) {
    case "ae":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#fff" />
          <rect width="24" height="5.34" fill="#009739" />
          <rect y="10.66" width="24" height="5.34" fill="#111" />
          <rect width="6.2" height="16" fill="#EF3340" />
        </svg>
      );
    case "tr":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#E30A17" />
          <circle cx="9.6" cy="8" r="4" fill="#fff" />
          <circle cx="10.8" cy="8" r="3.2" fill="#E30A17" />
          <path fill="#fff" d="m14.1 8 1.15-1.35.35 1.55 1.5.15-1.15 1.05.4 1.5-1.35-.75-1.3.8.35-1.5-1.2-1 .15-1.55z" />
        </svg>
      );
    case "qa":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#8A1538" />
          <path fill="#fff" d="M0 0h7.2l2 1.6-2 1.6 2 1.6-2 1.6 2 1.6-2 1.6 2 1.6-2 1.6 2 1.6H0V0z" />
        </svg>
      );
    case "ge":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#fff" />
          <rect x="10.2" width="3.6" height="16" fill="#FF0000" />
          <rect y="6.2" width="24" height="3.6" fill="#FF0000" />
          <rect x="3.1" y="1.5" width="2.2" height="0.7" fill="#FF0000" />
          <rect x="3.85" y="0.8" width="0.7" height="2.2" fill="#FF0000" />
          <rect x="18.7" y="1.5" width="2.2" height="0.7" fill="#FF0000" />
          <rect x="19.45" y="0.8" width="0.7" height="2.2" fill="#FF0000" />
          <rect x="3.1" y="13.8" width="2.2" height="0.7" fill="#FF0000" />
          <rect x="3.85" y="13" width="0.7" height="2.2" fill="#FF0000" />
          <rect x="18.7" y="13.8" width="2.2" height="0.7" fill="#FF0000" />
          <rect x="19.45" y="13" width="0.7" height="2.2" fill="#FF0000" />
        </svg>
      );
    case "kz":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#00AFCA" />
          <circle cx="12" cy="8" r="3.1" fill="#FEC50C" />
          <path stroke="#FEC50C" strokeWidth="0.7" d="M12 3.4v1.2M12 11.4v1.2M7.4 8H6.2M17.8 8h-1.2M8.6 4.7l.8.9M15.4 11.3l-.8-.9M15.4 4.7l-.8.9M8.6 11.3l.8-.9" />
        </svg>
      );
    case "sa":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#006C35" />
          <path d="M5.5 10.6h12.2" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
          <path d="m16.8 10.6 1.6-.9" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M7 7.2c1.2-.7 2.6-.7 4 0 1.3-.7 2.7-.7 4 0" stroke="#fff" strokeWidth="0.7" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "vn":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#DA251D" />
          <path fill="#FFCD00" d="m12 3.4 1.16 3.4h3.58l-2.9 2.1 1.1 3.4L12 10.3 8.06 12.3l1.1-3.4-2.9-2.1h3.58z" />
        </svg>
      );
    case "az":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="5.34" fill="#00B5E2" />
          <rect y="5.34" width="24" height="5.32" fill="#EF3340" />
          <rect y="10.66" width="24" height="5.34" fill="#509E2F" />
          <circle cx="11" cy="8" r="2.1" fill="#fff" />
          <circle cx="11.7" cy="8" r="1.7" fill="#EF3340" />
          <path fill="#fff" d="m14.2 8 .55-.7.15.75.75.05-.58.5.2.72-.67-.38-.62.4.18-.73-.58-.48.74.08z" />
        </svg>
      );
    case "th":
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#A51931" />
          <rect y="2.66" width="24" height="10.68" fill="#F4F5F8" />
          <rect y="5.34" width="24" height="5.32" fill="#2D2A4A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={shell}>
          <rect width="24" height="16" fill="#003399" />
          <g fill="#FC0">
            <circle cx="12" cy="2.3" r="0.55" />
            <circle cx="15" cy="3.1" r="0.55" />
            <circle cx="17.2" cy="5.2" r="0.55" />
            <circle cx="17.9" cy="8" r="0.55" />
            <circle cx="17.2" cy="10.8" r="0.55" />
            <circle cx="15" cy="12.9" r="0.55" />
            <circle cx="12" cy="13.7" r="0.55" />
            <circle cx="9" cy="12.9" r="0.55" />
            <circle cx="6.8" cy="10.8" r="0.55" />
            <circle cx="6.1" cy="8" r="0.55" />
            <circle cx="6.8" cy="5.2" r="0.55" />
            <circle cx="9" cy="3.1" r="0.55" />
          </g>
        </svg>
      );
  }
}
