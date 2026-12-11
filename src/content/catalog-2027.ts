import { whatsappUrl } from '../config/site';

export const catalogDocuments = {
  memberships: '/documentos/membresias-2027.pdf',
  firstVisit: '/documentos/primera-visita-2027.pdf',
  thermal: '/documentos/zonas-humedas-2027.pdf',
  privacy: '/documentos/tratamiento-de-datos-personales.pdf',
} as const;

const pesos = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

export function formatCatalogPrice(amount: number) {
  return `$${pesos.format(amount)}`;
}

export function catalogInquiry(name: string) {
  const query = new URLSearchParams({ text: `Hola, Igni. Quiero consultar la disponibilidad y las condiciones de ${name} en el catálogo 2027.` });
  return `${whatsappUrl}?${query}`;
}

export const firstVisitOffers = [
  {
    name: 'Clase suelta',
    price: 85_000,
    description: 'Una clase de 60 minutos a elección entre yoga, pilates, funcional o una práctica holística.',
    includes: ['Requiere reserva previa.', 'Cancelación gratuita hasta 12 horas antes.'],
  },
  {
    name: 'Ritual Termal libre',
    price: 100_000,
    description: '60 minutos con tres rondas de sauna, tina de hielo y descanso.',
    includes: ['Máximo un ritual por persona al día.', 'Hora valle a $75.000, de lunes a viernes entre las 10:00 y las 16:00.', 'En hora pico, el catálogo indica reservar con 24 horas de anticipación.'],
  },
  {
    name: 'Semana de prueba',
    price: 229_000,
    description: 'Tres ingresos en siete días para probar las experiencias que elijas.',
    includes: ['Un pase para un invitado.', 'Abono de $40.000 al primer mes si te afilias.', 'Masaje opcional a precio de miembro de $160.000.'],
  },
];

export const thermalOffers = [
  { name: 'Ritual suelto', price: 100_000, description: 'Un ritual de 60 minutos. Vigencia de un día.' },
  { name: 'Hora valle', price: 75_000, description: 'Un ritual, de lunes a viernes de 10:00 a 16:00. Vigencia de un día.' },
  { name: 'Bono Termal x 5', price: 450_000, description: 'Cinco rituales compartibles, con tres meses de vigencia.', includes: ['$90.000 por ritual.'] },
  { name: 'Bono Termal x 10', price: 800_000, description: 'Diez rituales compartibles, con seis meses de vigencia.', includes: ['$80.000 por ritual.'] },
  { name: 'Ritual Dúo', price: 180_000, description: 'Un ritual de 60 minutos para dos personas en el mismo bloque.', includes: ['$90.000 por persona. Vigencia de un día.'] },
  { name: 'Círculo Privado', price: 1_290_000, description: '90 minutos de uso exclusivo de la zona húmeda para hasta diez personas.', includes: ['Facilitador y bebida funcional para cada invitado.', 'De lunes a viernes de 10:00 a 16:00.', '$129.000 por persona con el grupo completo.'] },
];
