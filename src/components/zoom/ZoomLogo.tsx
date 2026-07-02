export function ZoomLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" rx="8" fill="#0E72ED" />
      <path
        d="M8 12.5C8 10.57 9.57 9 11.5 9h5.2c1.38 0 2.5 1.12 2.5 2.5v.3c0 .55.45 1 1 1h1.3c1.38 0 2.5 1.12 2.5 2.5V20c0 1.93-1.57 3.5-3.5 3.5h-5.2c-1.38 0-2.5-1.12-2.5-2.5v-.3c0-.55-.45-1-1-1H9.5C8.12 19.7 7 18.58 7 17.2v-2.2C7 13.07 8.57 11.5 10.5 11.5H11c.55 0 1-.45 1-1v-.5Z"
        fill="white"
      />
      <circle cx="22.5" cy="14" r="2.5" fill="white" fillOpacity="0.9" />
    </svg>
  );
}
