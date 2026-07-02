import type { SVGProps } from 'react'

type IconName =
  | 'wrench'
  | 'laptop'
  | 'apple'
  | 'drive'
  | 'shield'
  | 'gamepad'
  | 'wifi'
  | 'windows'
  | 'screen'
  | 'cpu'
  | 'building'

const paths: Record<IconName, React.ReactNode> = {
  wrench: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 5-5.4l-2.5 2.5-2.1-.4-.4-2.1 2.5-2.5Z" />
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 20h20" />
    </>
  ),
  apple: (
    <>
      <path d="M12 7c.5-2 2-3 3.5-3 .2 1.7-.9 3-3.5 3Z" />
      <path d="M16.5 12.5c0-2 1.3-2.8 1.4-2.9a3.7 3.7 0 0 0-2.9-1.6c-1.2 0-1.8.6-2.7.6-.9 0-1.6-.6-2.7-.6a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .6 1 1.4 2 2.4 2 .9 0 1.3-.6 2.5-.6s1.5.6 2.5.6 1.7-.9 2.3-1.9c.4-.6.7-1.3.9-2-2-.7-2.1-3-1.1-4.1Z" />
    </>
  ),
  drive: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.6" />
    </>
  ),
  gamepad: (
    <>
      <rect x="2" y="7" width="20" height="10" rx="4" />
      <path d="M7 11v2M6 12h2M15 11.5h.01M18 13.5h.01" />
    </>
  ),
  wifi: (
    <>
      <path d="M2 8.5a15 15 0 0 1 20 0" />
      <path d="M5 12a10 10 0 0 1 14 0" />
      <path d="M8.5 15.5a5 5 0 0 1 7 0" />
      <path d="M12 19h.01" />
    </>
  ),
  windows: (
    <>
      <path d="M3 5.5 11 4.3V11H3V5.5Z" />
      <path d="M13 4 21 3v8h-8V4Z" />
      <path d="M3 13h8v5.7L3 17.5V13Z" />
      <path d="M13 13h8v8l-8-1.2V13Z" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3" />
    </>
  ),
}

export function ServiceIcon({
  name,
  ...props
}: { name?: string | null } & Omit<SVGProps<SVGSVGElement>, 'name'>) {
  const key = (name && name in paths ? name : 'wrench') as IconName
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[key]}
    </svg>
  )
}
