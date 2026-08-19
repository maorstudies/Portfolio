const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
}

export const Github = (p) => (
  <svg {...base} strokeWidth={1.7} width={p.size || 22} height={p.size || 22} {...p}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19.9 5a4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.7 12.7 0 0 0-6.6 0C6.9 1.1 5.8 1.4 5.8 1.4A4.9 4.9 0 0 0 5.7 5a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22" />
  </svg>
)
export const Linkedin = (p) => (
  <svg {...base} strokeWidth={1.7} width={p.size || 22} height={p.size || 22} {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)
export const Mail = (p) => (
  <svg {...base} width={p.size || 22} height={p.size || 22} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
)
export const Phone = (p) => (
  <svg {...base} width={p.size || 22} height={p.size || 22} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
)
export const Pin = (p) => (
  <svg {...base} width={p.size || 22} height={p.size || 22} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)
export const Folder = (p) => (
  <svg {...base} width={p.size || 24} height={p.size || 24} {...p}>
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.9 3.9A2 2 0 0 0 8.2 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
)
export const ArrowDown = (p) => (
  <svg {...base} strokeWidth={2.2} width={p.size || 17} height={p.size || 17} {...p}>
    <path d="M12 5v14M19 12l-7 7-7-7" />
  </svg>
)
export const Download = (p) => (
  <svg {...base} strokeWidth={2.1} width={p.size || 18} height={p.size || 18} {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="M7 10l5 5 5-5M12 15V3" />
  </svg>
)
export const Send = (p) => (
  <svg {...base} strokeWidth={2.1} width={p.size || 18} height={p.size || 18} {...p}>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
  </svg>
)
export const Menu = (p) => (
  <svg {...base} strokeWidth={2} width={p.size || 20} height={p.size || 20} {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
)
export const Close = (p) => (
  <svg {...base} strokeWidth={2} width={p.size || 20} height={p.size || 20} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

const cap = (p) => (
  <svg {...base} width={17} height={17} {...p}>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
)
const shield = (p) => (
  <svg {...base} width={17} height={17} {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>
)
const brief = (p) => (
  <svg {...base} width={17} height={17} {...p}>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)
const book = (p) => (
  <svg {...base} width={17} height={17} {...p}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z" />
  </svg>
)
export const timelineIcons = { cap, shield, brief, book }
