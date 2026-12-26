/**
 * Centralized launch configuration for Odo Notes.
 * Swap the placeholder links and contact info below before launching.
 */
export const ASSETS = {
  logo: '/assets/aistudio/odo-app-icon_9bb49543.png',
} as const;

export const SITE_CONFIG = {
  brand: 'odo',
  productName: 'Odo Notes',
  version: 'Beta',
  versionTag: 'v1.0.0-beta',
  tagline: 'A quiet space for thoughts to connect.',
  closingLine: 'Just write.',
  closingSub: "Your ideas don't need a system before they can begin.",
  footerSignOff: 'Made with restraint.',

  // Owner-swappable channels
  feedbackEmail: 'dolomary47@gmail.com',
  githubIssuesUrl: 'https://github.com/dolomary47-glitch/Odo-Notes-App/issues',
  feedbackFormEndpoint: null as string | null,
} as const;

export type DesktopOS = 'macos' | 'windows' | 'linux';

export type DesktopPlatform =
  | 'macos-arm'
  | 'macos-intel'
  | 'windows-exe'
  | 'windows-msi'
  | 'linux-deb'
  | 'linux-rpm'
  | 'linux-appimage';

export interface DownloadTarget {
  id: DesktopPlatform;
  os: DesktopOS;
  label: string;
  arch: string;
  format: string;
  fileName: string;
  requirements: string;
  recommended?: boolean;
  url: string;
}

export const DOWNLOAD_TARGETS: DownloadTarget[] = [
  {
    id: 'macos-arm',
    os: 'macos',
    label: 'Apple Silicon',
    arch: 'ARM64',
    format: '.dmg',
    fileName: 'Odo.Notes_1.0.0-beta_aarch64.dmg',
    requirements: 'Best for M1, M2, M3 & M4 Macs',
    recommended: true,
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_aarch64.dmg',
  },
  {
    id: 'macos-intel',
    os: 'macos',
    label: 'Intel',
    arch: 'x86_64',
    format: '.dmg',
    fileName: 'Odo.Notes_1.0.0-beta_x64.dmg',
    requirements: 'For older Intel-based Macs',
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_x64.dmg',
  },
  {
    id: 'windows-exe',
    os: 'windows',
    label: 'Standard Installer',
    arch: 'x64',
    format: '.exe',
    fileName: 'Odo.Notes_1.0.0-beta_x64-setup.exe',
    requirements: 'Recommended for Windows 10 & 11',
    recommended: true,
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_x64-setup.exe',
  },
  {
    id: 'windows-msi',
    os: 'windows',
    label: 'Windows Package',
    arch: 'x64',
    format: '.msi',
    fileName: 'Odo.Notes_1.0.0-beta_x64_en-US.msi',
    requirements: 'MSI installer for Windows 10 & 11',
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_x64_en-US.msi',
  },
  {
    id: 'linux-deb',
    os: 'linux',
    label: 'Debian / Ubuntu',
    arch: 'amd64',
    format: '.deb',
    fileName: 'Odo.Notes_1.0.0-beta_amd64.deb',
    requirements: 'Ubuntu, Debian, Mint & Pop!_OS',
    recommended: true,
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_amd64.deb',
  },
  {
    id: 'linux-rpm',
    os: 'linux',
    label: 'Fedora / RHEL',
    arch: 'x86_64',
    format: '.rpm',
    fileName: 'Odo.Notes-1.0.0-beta-1.x86_64.rpm',
    requirements: 'Fedora, Red Hat & openSUSE',
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes-1.0.0-beta-1.x86_64.rpm',
  },
  {
    id: 'linux-appimage',
    os: 'linux',
    label: 'Portable AppImage',
    arch: 'amd64',
    format: '.AppImage',
    fileName: 'Odo.Notes_1.0.0-beta_amd64.AppImage',
    requirements: 'Runs on most modern Linux desktops',
    url: 'https://github.com/dolomary47-glitch/Odo-Notes-App/releases/download/v1.0.0-beta/Odo.Notes_1.0.0-beta_amd64.AppImage',
  },
];

export type RoutePath = '/' | '/features' | '/beta' | '/about' | '/faq' | '/privacy' | '/legal';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<RoutePath | '/404', RouteMeta> = {
  '/': {
    title: 'Odo Notes — A quiet space for thoughts to connect.',
    description:
      'A calm, private note-taking app for your computer. Write easily, link ideas together, and keep every thought safe.',
  },
  '/features': {
    title: 'Features — Odo Notes',
    description:
      'Everything Odo Notes helps you do: write cleanly, organize effortlessly, connect ideas, track habits, and protect your drafts.',
  },
  '/beta': {
    title: 'Try the beta — Odo Notes',
    description:
      'Download Odo Notes for Mac, Windows, or Linux and share your thoughts to help shape what comes next.',
  },
  '/about': {
    title: 'About — Odo Notes',
    description:
      'Why we made Odo Notes: calm software that stays out of your way so you can focus on your ideas.',
  },
  '/faq': {
    title: 'FAQ — Odo Notes',
    description:
      'Simple answers about how Odo Notes works, where your notes are saved, and joining the free beta.',
  },
  '/privacy': {
    title: 'Privacy Policy — Odo Notes',
    description:
      'Plain-English privacy policy for Odo Notes: local-first notes, no accounts, no tracking cookies, and full control over what you share.',
  },
  '/legal': {
    title: 'Legal & Terms — Odo Notes',
    description:
      'Simple terms of use, ownership rights, and beta software notice for Odo Notes.',
  },
  '/404': {
    title: "This page hasn't been written yet. — Odo Notes",
    description: 'The link may be wrong — or the note is waiting to be created.',
  },
};

export const NAV_LINKS: Array<{ label: string; path: RoutePath }> = [
  { label: 'Features', path: '/features' },
  { label: 'About', path: '/about' },
  { label: 'Beta', path: '/beta' },
  { label: 'FAQ', path: '/faq' },
];
