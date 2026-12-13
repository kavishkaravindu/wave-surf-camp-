import {
  AnchorHTMLAttributes,
  MouseEvent,
  useSyncExternalStore,
} from 'react';
import { stripBase, withBase } from './base';

/**
 * Minimal History-API router. Kept in-house so the site needs no extra
 * routing dependency. Paths are clean (e.g. /surfing) for SEO; the Vite dev
 * and preview servers already fall back to index.html for unknown paths.
 */

export const ROUTES = {
  home: '/',
  camp: '/surf-camp',
  accommodation: '/accommodation',
  // Surfing and packages share one page; both keys point to it so every
  // existing link lands there.
  surfing: '/surfing-packages',
  packages: '/surfing-packages',
  experiences: '/experiences',
  surfSpots: '/surf-spots',
  gallery: '/gallery',
  faq: '/faq',
  contact: '/contact',
} as const;

/** Old addresses that now open the Surfing Packages page. */
export const LEGACY_SURFING_PACKAGES_PATHS = ['/surfing', '/packages'] as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener('popstate', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('popstate', callback);
  };
}

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function usePathname(): string {
  return useSyncExternalStore(
    subscribe,
    () => normalizePath(stripBase(window.location.pathname)),
    () => '/',
  );
}

/** Scrolls to an element id, retrying briefly while the new page renders. */
export function scrollToHash(hash: string, attempt = 0) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return;
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (attempt < 10) {
    window.setTimeout(() => scrollToHash(hash, attempt + 1), 50);
  }
}

export function navigate(to: string) {
  const url = new URL(withBase(to), window.location.origin);
  const samePage =
    normalizePath(url.pathname) === normalizePath(window.location.pathname);

  window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
  listeners.forEach((listener) => listener());

  if (url.hash) {
    scrollToHash(url.hash);
  } else if (!samePage) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== '_self')
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return <a href={withBase(to)} target={target} onClick={handleClick} {...rest} />;
}
