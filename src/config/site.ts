export const site = {
  name: 'Igni Wellness House',
  origin: 'https://igniwellnesshouse.com',
  language: 'es-CO',
  address: {
    street: 'Calle 65 # 2-25',
    neighborhood: 'Chapinero Alto',
    city: 'Bogotá',
    country: 'Colombia',
    countryCode: 'CO',
  },
  contact: {
    email: 'hola@igniwellnesshouse.com',
    phone: '+573004431915',
  },
  social: {
    instagram: 'https://www.instagram.com/igniwellnesshouse/',
  },
} as const;

export const routes = {
  home: '/',
  experiences: '/servicios/',
  house: '/nosotros/',
  memberships: '/membresias/',
  originMembership: '/membresia-origen/',
  schedule: '/horarios/',
  plans: '/planes/',
  thermal: '/zonas-humedas/',
  participate: '/ser-parte-de-zenti/',
  community: '/ser-parte-de-zenti/comunidad/',
  archive: '/ser-parte-de-zenti/comunidad/archivo/',
  practice: '/ser-parte-de-zenti/eres-terapeuta/',
  therapists: '/ser-parte-de-zenti/terapeutas/',
  blog: '/blog/',
  terms: '/terminos-y-condiciones/',
  privacy: '/tratamiento-de-datos-personales/',
} as const;

export const noIndexPaths: readonly string[] = [routes.blog, routes.therapists, routes.schedule];

export const visitSectionId = 'visitanos';
export const visitPath = `${routes.house}#${visitSectionId}`;
export const navigation = [
  { label: 'Experiencias', href: routes.experiences },
  { label: 'La casa', href: routes.house },
  { label: 'Membresías', href: routes.memberships },
  { label: 'Comunidad', href: routes.community },
];

const { street, neighborhood, city } = site.address;
export const locationLabel = `${neighborhood}, ${city}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, ${locationLabel}`)}`;
export const whatsappUrl = `https://wa.me/${site.contact.phone.slice(1)}`;
