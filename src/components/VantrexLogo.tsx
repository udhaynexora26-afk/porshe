interface VantrexLogoProps {
  className?: string;
}

export function VantrexMark({ className = 'h-7 w-8' }: VantrexLogoProps) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 6L24.5 14.5L32 45L4 6Z"
        fill="#E11D2B"
      />
      <path
        d="M60 6L39.5 14.5L32 45L60 6Z"
        fill="#C8D0DC"
      />
      <path
        d="M17 11.5L32 34L47 11.5L32 18.5L17 11.5Z"
        fill="#06070A"
      />
      <path
        d="M27.5 18L32 45L36.5 18L32 23L27.5 18Z"
        fill="#F8FAFC"
      />
    </svg>
  );
}
