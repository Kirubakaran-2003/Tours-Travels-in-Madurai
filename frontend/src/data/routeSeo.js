export const SITE_URL = 'https://toursandtravelsinmadurai.in';

export const ROUTE_SEO = {
  '/': {
    canonicalPath: '/',
    title: 'Tours and Travels in Madurai | Madurai Taxi Booking, Innova Crysta & Tempo Traveller',
    description:
      '24 hours taxi in Madurai for Madurai airport taxi, Meenakshi temple tour taxi, Rameswaram & Kodaikanal cabs, low price Sedan (Dzire/Etios), 7 seater Innova Crysta hire & 12/17 seater Tempo Traveller with Hindi speaking drivers.'
  },
  '/about': {
    canonicalPath: '/about',
    title: 'About Us | Best Taxi Service in Madurai & Hindi Speaking Drivers',
    description:
      'Trusted Madurai cab service since 2015 offering 24 hours airport pickups, Meenakshi Temple tours, Hindi speaking drivers for North Indian tourists, Sedan, Innova Crysta & Tempo Traveller rentals.'
  },
  '/routes': {
    canonicalPath: '/routes',
    title: 'Outstation Routes | Madurai to Rameswaram, Kanyakumari, Kodaikanal & Chennai Taxi',
    description:
      'Book Madurai to Rameswaram taxi, Kanyakumari, Kodaikanal hill station, Munnar & Chennai one-way cabs with transparent per-km pricing, zero hidden fees & experienced highway drivers.'
  },
  '/vehicles': {
    canonicalPath: '/vehicles',
    title: 'Vehicles & Tariff | Sedan, Innova Crysta & Tempo Traveller in Madurai',
    description:
      'Compare Madurai taxi rates & outstation tariffs for 4 seater Dzire & Etios Sedans, 7 seater Innova & Innova Crysta AC, and 14 & 18 seater Tempo Travellers on rent in Madurai.'
  },
  '/packages': {
    canonicalPath: '/packages',
    title: 'Tour Packages | Madurai Rameswaram & Tamil Nadu Tour Package Taxi',
    description:
      'Explore curated Madurai temple tours, Madurai Rameswaram Kanyakumari pilgrimage circuits, Kodaikanal & Munnar hill station packages, and South India family tour cabs.'
  },
  '/book': {
    canonicalPath: '/book',
    title: 'Book a Cab Online | 24 Hours Madurai Taxi & Airport Pickup',
    description:
      'Book your Madurai taxi online in under a minute for Madurai Airport (IXM) pickups, local sightseeing, and outstation trips with instant fare estimate and WhatsApp confirmation.'
  },
  '/contact': {
    canonicalPath: '/contact',
    title: 'Contact Us | 24 Hours Taxi in Madurai & Tempo Traveller Desk',
    description:
      'Call or WhatsApp +91 80721 22591 for 24/7 Madurai cab booking, Madurai Airport taxi dispatch, wedding Tempo Traveller hire & South India tour enquiries.'
  },
  '/privacy-policy': {
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy | Tours and Travels in Madurai',
    description:
      'Privacy Policy for Tours and Travels in Madurai explaining how booking details, contact phone numbers & WhatsApp trip requests are handled securely.'
  },
  '/terms-and-conditions': {
    canonicalPath: '/terms-and-conditions',
    title: 'Terms & Conditions | Tours and Travels in Madurai',
    description:
      'Terms and Conditions for Madurai taxi booking including minimum km rules, driver batta, tollgate, parking, hill entry & inter-state permit policies.'
  }
};

export const ROUTE_ALIASES = {
  '/booking': '/book',
  '/calculator': '/vehicles'
};

export function normalizeRoutePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return ROUTE_ALIASES[cleaned] || cleaned;
}

export function getRouteSeo(pathname = '/', siteUrl = SITE_URL) {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  const canonicalKey = normalizeRoutePath(pathname);
  const meta = ROUTE_SEO[canonicalKey] || ROUTE_SEO['/'];
  const canonicalUrl = meta.canonicalPath === '/' ? `${baseUrl}/` : `${baseUrl}${meta.canonicalPath}`;
  return {
    ...meta,
    canonicalUrl
  };
}
