type IconProps = { className?: string };

export function MicIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}

export function MicOffIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.76 15.17 19 16.4 16.4 19l-1.24-1.23a7 7 0 0 1-9.16 0L4.6 19 3.36 17.76l1.24-1.23a7 7 0 0 1 0-9.08L3.36 6.24 4.6 5l1.24 1.23a7 7 0 0 1 9.16 0L16.4 5 17.76 6.24l-1.24 1.23a7 7 0 0 1 0 9.08ZM12 16a5 5 0 0 0 5-5V9.41l-6 6V14a3 3 0 0 0 3 3Z" />
    </svg>
  );
}

export function VideoIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm14 1.5 4-2.5v12l-4-2.5V8.5Z" />
    </svg>
  );
}

export function VideoOffIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.27 2 2 3.27l2.74 2.74A2 2 0 0 0 4 7v10a2 2 0 0 0 2 2h8.18l2.55 2.55L19.73 22 21 20.73 3.27 2ZM16 15.18V7.82l6-3.75v8.36l-2.55 2.55L16 15.18ZM6 17a2 2 0 0 1-2-2V9.27l9.73 9.73H6Z" />
    </svg>
  );
}

export function UsersIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0H2Zm12.5-6.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM15 22a5.5 5.5 0 0 1 11 0h-11Z" />
    </svg>
  );
}

export function ChatIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ShareIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 5a2 2 0 0 1 2-2h8v4H5v10H3V5Zm11 1V3h7v7h-2V7.41l-7.29 7.3-1.42-1.42 7.3-7.29H14Z" />
    </svg>
  );
}

export function MoreIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm-1 13-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6Z" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v16h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 18H8V7h11v16Z" />
    </svg>
  );
}

export function PlusIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z" />
    </svg>
  );
}

export function JoinIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H14v2H6.5a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5H14v2H6.5A2.5 2.5 0 0 1 4 17.5v-11ZM16 8l5 4-5 4v-3h-6v-2h6V8Z" />
    </svg>
  );
}
