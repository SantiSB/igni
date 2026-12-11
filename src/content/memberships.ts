export const membershipTerms = [
  { label: 'Mensual', months: 1 },
  { label: 'Trimestral', months: 3 },
  { label: 'Semestral', months: 6 },
  { label: 'Anual', months: 12 },
] as const;

export const membershipChoices = [
  { title: 'Ritual Termal', description: 'Sauna y baño frío.' },
  { title: 'Movimiento', description: 'Yoga, pilates, funcional o danza.' },
  { title: 'Prácticas holísticas', description: 'Respiración, baños de sonido, cacao, meditación, tarot y más.' },
];

const confirmMonthlyVisits = 'Confirma con Igni cuántos ingresos incluye este plan al mes.';

export const membershipPlans = [
  { name: 'Semilla', prices: [349_000, 335_000, 315_000, 310_000], includes: ['4 ingresos al mes.', '1 evento de comunidad.'] },
  { name: 'Raíz', prices: [569_000, 545_000, 515_000, 505_000], includes: ['8 ingresos al mes.', '2 clases de regalo.', '1 evento de comunidad.'] },
  {
    name: 'Fuego',
    prices: [799_000, 760_000, 720_000, 705_000],
    review: confirmMonthlyVisits,
    includes: ['4 clases de regalo.', '1 ritual individual de masaje o psicología.', '1 evento de comunidad.', '1 pase de invitado.'],
  },
  {
    name: 'Tierra',
    prices: [1_049_000, 1_000_000, 945_000, 925_000],
    review: confirmMonthlyVisits,
    includes: ['4 clases de regalo.', '1 ritual individual de masaje o psicología.', '1 evento de comunidad.', '2 pases de invitado.'],
  },
];
