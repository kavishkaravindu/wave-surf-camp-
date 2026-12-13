import { absoluteUrl } from './base';
import { useEffect } from 'react';

export const SITE_NAME = 'Wavy Ceylon Surf Camp';

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Optional page-specific JSON-LD objects (merged into one @graph). */
  jsonLd?: Record<string, unknown>[];
  breadcrumbs?: { name: string; path: string }[];
  /** Social sharing image (site-relative path). */
  image?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/** Sets per-page title, description, canonical, Open Graph and JSON-LD. */
export function usePageMeta({ title, description, path, jsonLd, breadcrumbs, image }: PageMeta) {
  useEffect(() => {
    const url = absoluteUrl(path);
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    const ogImage = absoluteUrl(image ?? '/src/assets/images/hero_palm_surf_1797102223126.jpg');
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:image', ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const graph: Record<string, unknown>[] = [...(jsonLd ?? [])];
    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      });
    }

    let script = document.getElementById('page-jsonld');
    if (graph.length > 0) {
      if (!script) {
        script = document.createElement('script');
        script.id = 'page-jsonld';
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    } else {
      script?.remove();
    }
  }, [title, description, path, jsonLd, breadcrumbs, image]);
}
