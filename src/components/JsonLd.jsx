import { useEffect } from 'react';
import { restaurant } from '../data/restaurant';
import { SITE_URL } from '../hooks/usePageMeta';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function schema() {
  const openingHoursSpecification = restaurant.hours.flatMap((ranges, i) => ranges.map((range) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${DAYS[i]}`,
    opens: range.open,
    closes: range.close,
  })));

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    url: SITE_URL,
    image: new URL(restaurant.image || '/og-image.jpg', SITE_URL).href,
    telephone: restaurant.telephone || restaurant.phone,
    servesCuisine: restaurant.servesCuisine || 'Tasting menu',
    priceRange: restaurant.priceRange || '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.address.street,
      addressLocality: restaurant.address.city,
      addressCountry: restaurant.address.country,
    },
    openingHoursSpecification,
    sameAs: Object.values(restaurant.socials),
  };
}

/** Injects schema.org Restaurant structured data once; it stays on every route. */
export function JsonLd() {
  useEffect(() => {
    const id = 'restaurant-jsonld';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.id = id;
      el.type = 'application/ld+json';
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(schema());
  }, []);

  return null;
}

export default JsonLd;
