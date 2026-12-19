import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

// TODO: replace this placeholder domain with the real site URL before launch.
export const SITE_URL = 'https://www.example.com';
const BRAND = 'cioThe_Chef';
const DEFAULT_IMAGE = '/og-image.jpg';

function localize(value, lang) {
  if (value && typeof value === 'object') return value[lang] ?? value.en ?? '';
  return value ?? '';
}

function ensureMeta(attr, key) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  return el;
}

/** Sets title/description/canonical/Open Graph/Twitter tags and <html lang> for the current route. */
export function usePageMeta({ title, description, image = DEFAULT_IMAGE } = {}) {
  const { lang } = useI18n();
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = localize(title, lang);
    const pageDescription = localize(description, lang);
    const url = new URL(pathname || '/', SITE_URL).href;

    document.title = pageTitle ? `${pageTitle} | ${BRAND}` : BRAND;
    document.documentElement.lang = lang;

    ensureMeta('name', 'description').setAttribute('content', pageDescription);
    ensureMeta('property', 'og:title').setAttribute('content', pageTitle);
    ensureMeta('property', 'og:description').setAttribute('content', pageDescription);
    ensureMeta('property', 'og:image').setAttribute('content', new URL(image, SITE_URL).href);
    ensureMeta('property', 'og:type').setAttribute('content', 'website');
    ensureMeta('name', 'twitter:card').setAttribute('content', 'summary_large_image');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, image, lang, pathname]);
}

export default usePageMeta;
