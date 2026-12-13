/**
 * Base path support. Locally the site runs at "/", on GitHub Pages it runs
 * under "/<repo-name>/" (set by `base` in vite.config.ts). App code keeps
 * using clean paths like "/surfing"; these helpers add the prefix.
 */
export const BASE = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

/** Prefix a root-relative path ("/images/x.webp") with the base path. */
export const withBase = (path: string) =>
  path.startsWith('/') && !path.startsWith('//') && !(BASE && path.startsWith(`${BASE}/`)) ? `${BASE}${path}` : path;

/** Strip the base path from a browser pathname. */
export const stripBase = (pathname: string) =>
  BASE && (pathname === BASE || pathname.startsWith(`${BASE}/`)) ? pathname.slice(BASE.length) || '/' : pathname;

/** Absolute URL (for canonical links, Open Graph and JSON-LD). */
export const absoluteUrl = (path: string) => `${window.location.origin}${withBase(path)}`;
