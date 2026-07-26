import type { ReactElement, SVGProps } from "react";
import type { IconKey } from "@/types/content";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  viewBox: "0 0 24 24",
  strokeWidth: 1.5,
  stroke: "currentColor",
} as const;

export function ShieldCutIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
      <path
        d="M24 4 8 10v11c0 10.5 6.8 18.4 16 22 9.2-3.6 16-11.5 16-22V10L24 4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M24 12v9M24 21a4 4 0 1 0 0 8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path
        d="M12 34 34 10"
        stroke="var(--color-alarm)"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

const paths: Record<IconKey, ReactElement> = {
  quote: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 7.5h6M9 12h6M9 16.5h3M4.5 4.5h15A1.5 1.5 0 0121 6v10.5a1.5 1.5 0 01-1.5 1.5H9l-4.5 4.5V6A1.5 1.5 0 014.5 4.5z"
    />
  ),
  select: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 4.5 4.5 9m0 0L9 13.5M4.5 9h15M15 10.5l4.5 4.5m0 0L15 19.5m4.5-4.5h-15"
    />
  ),
  blueprint: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 3.75h9L19.5 9v11.25a.75.75 0 01-.75.75H4.5a.75.75 0 01-.75-.75V4.5a.75.75 0 01.75-.75zM13.5 3.75V9h5.25M8 13h8M8 16.5h5"
    />
  ),
  agreement: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 9.75 10.5 12l4.25-4.5M4.5 5.25h15v13.5a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75V5.25z"
    />
  ),
  audit: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 4.5a6.5 6.5 0 104.03 11.62l4.42 4.43M11 4.5a6.5 6.5 0 016.5 6.5M11 4.5c-3.59 0-6.5 2.91-6.5 6.5"
    />
  ),
  certificate: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 15.75 6.75 21l-1.5-3-3.375.75L4.5 15M18.75 15l2.625 3.75-3.375-.75-1.5 3-2.25-5.25M15 8.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
    />
  ),
  factory: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 21V10.5l6 3.75V10.5l6 3.75V10.5l4.5 3V21M3 21h18M6 21v-3.75M12 21v-3.75M18 21v-3.75"
    />
  ),
  install: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 6 6 10.5m0 0L2.25 6.75m3.75 3.75L2.25 14.25M13.5 18l4.5-4.5m0 0 3.75 3.75M18 13.5l3.75-3.75M8.25 15.75l7.5-7.5"
    />
  ),
  service: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.42 15.17 17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
    />
  ),
  shield: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3.75 5.25 6v5.5c0 5.25 3.4 9.2 6.75 11 3.35-1.8 6.75-5.75 6.75-11V6L12 3.75z"
    />
  ),
  signal: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 12h4.5l2.25-6 3 12 2.25-6h4.5"
    />
  ),
  power: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 3 6 13.5h5.25L10.5 21 18 10.5h-5.25L13.5 3z"
    />
  ),
  phone: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 00-1.173.417l-.97 1.293a12.035 12.035 0 01-7.143-7.143l1.293-.97a1.125 1.125 0 00.417-1.173L7.965 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
    />
  ),
  mail: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  ),
  upload: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 8.25 12 4.5m0 0 3 3.75M12 4.5v12M4.5 16.5v2.25a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V16.5"
    />
  ),
  check: (
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
  ),
};

export function Icon({ name, ...props }: { name: IconKey } & IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" {...base} {...props}>
      {paths[name]}
    </svg>
  );
}
