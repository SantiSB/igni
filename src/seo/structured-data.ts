import { routes, site } from '../config/site';
import { canonicalUrl } from './metadata';

export const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${canonicalUrl(routes.home)}#igni-business`,
  name: site.name,
  url: canonicalUrl(routes.home),
  telephone: site.contact.phone,
  email: site.contact.email,
  sameAs: [site.social.instagram],
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${site.address.street}, ${site.address.neighborhood}`,
    addressLocality: site.address.city,
    addressCountry: site.address.countryCode,
  },
};

export function breadcrumbs(items: readonly { label: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ label, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: canonicalUrl(path),
    })),
  };
}
