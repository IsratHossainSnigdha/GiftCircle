export interface GiftCircleLogoProps {
  className?: string;
}

export function GiftCircleLogo({ className = "" }: GiftCircleLogoProps) {
  return (
    <a
      href="/"
      aria-label="GiftCircle home"
      className={`inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-purple ${className}`}
    >
      <svg
        aria-hidden="true"
        className="size-10 shrink-0"
        fill="none"
        viewBox="0 0 40 40"
      >
        <path
          d="M11.2 14.2a11.5 11.5 0 0 1 17.6-.1M28.8 25.8a11.5 11.5 0 0 1-17.6.1"
          stroke="#7555E8"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <path
          d="m13.5 14.5 4.1 3.2m8.9-3.2-4.1 3.2m-2.4 5.2v3"
          stroke="#7555E8"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="13" r="3.5" fill="#F5B8D0" />
        <circle cx="28" cy="13" r="3.5" fill="#B9A5FF" />
        <circle cx="20" cy="29" r="3.5" fill="#7555E8" />
        <path
          d="m20 16.5 3.5 3.5-3.5 3.5-3.5-3.5 3.5-3.5Z"
          fill="#160D2B"
        />
        <circle cx="20" cy="20" r="1.15" fill="#FAF8FF" />
      </svg>
      <span className="font-heading text-xl font-bold tracking-[-0.045em] text-midnight-purple">
        Gift<span className="text-primary-purple">Circle</span>
      </span>
    </a>
  );
}
