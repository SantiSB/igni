import { routes } from '../config/site';
import archive from './media-archive.json';

export const archiveDescription = 'Fotos y videos de la casa, sus encuentros y la comunidad de Igni Wellness House.';

const collections = [
  { id: 'la-casa', title: 'La casa', description: 'La fachada, los salones y momentos de encuentro en Chapinero Alto.', cover: 'brn00007' },
  { id: 'apertura', title: 'Apertura de Igni', description: 'Primeros encuentros, prácticas de movimiento y momentos para compartir en la casa.', cover: 'dsc00764' },
  { id: 'sound-scape', title: 'Sound Scape', description: 'Una noche de escucha y música en Igni, el 6 de diciembre de 2026.', cover: '06-12-2026-jy-50' },
  { id: 'colombiatech-week', title: 'Colombia Tech Week', description: 'Galería, adelanto y resumen en video del encuentro en Igni.', cover: 'recap' },
  { id: 'noviembre', title: 'Noviembre de 2026', description: 'Una galería de prácticas y encuentros en la casa durante noviembre.', cover: 'bur01997' },
  { id: 'diciembre', title: 'Diciembre de 2026', description: 'Los videos de la agenda de diciembre y de la semana de prueba.', cover: 'eventos-1' },
  { id: 'la-cocha', title: 'La Cocha', description: 'Paisajes y momentos compartidos en La Cocha, reunidos en video.', cover: 'clips-22' },
  { id: 'videos-de-igni', title: 'Videos de Igni', description: 'Tres palabras para describir Igni, un recorrido por la casa, el gong y la agenda de octubre de 2026.', cover: 'pov-2' },
];

const videoDescriptions: Record<string, string> = {
  'agenda-oct-1': 'Programación anunciada: Vino y Arte (9 de octubre), Single Nights (10 de octubre), Therapy Business Club: encuentro entre terapeutas (16 de octubre) y Aquelarre (24 de octubre).',
  'eventos-1': 'Programación anunciada: Cenizas y cacao (5 de diciembre, 9 a. m.), Sound Scape (6 de diciembre, 5 p. m.) y Día de Velitas Igni (7 de diciembre, 7 p. m.).',
};

const videoTitles: Record<string, string> = {
  '3-palabras-igni': 'Igni en tres palabras',
  'agenda-oct-1': 'Agenda de octubre de 2026',
  'coming-soon-3': 'Colombia Tech Week · Adelanto',
  recap: 'Colombia Tech Week · Resumen',
  'eventos-1': 'Agenda de diciembre de 2026',
  'semana-de-prueba-4': 'Semana de prueba de diciembre de 2026',
  'pov-2': 'Un recorrido por Igni',
  gong: 'Gong en Igni',
  ron: 'Ron en Igni',
};

export const archiveCollections = collections.map(({ cover, ...collection }) => {
  const items = archive.filter(({ group }) => group === collection.id)
    .sort((first, second) => first.id.localeCompare(second.id, 'es', { numeric: true }));
  const featured = items.find(({ id }) => id === cover);
  if (!featured) throw new Error(`Falta la portada de la colección ${collection.id}`);

  return {
    ...collection,
    cover: featured,
    href: `${routes.archive}${collection.id}/`,
    photos: items.filter(({ kind }) => kind === 'photo'),
    videos: items.filter(({ kind }) => kind === 'video').map((video) => ({
      ...video,
      description: videoDescriptions[video.id],
      title: videoTitles[video.id] ?? `La Cocha · Clip ${video.id.replace('clips-', '')}`,
    })),
  };
});

export function archivePhoto(group: string, id: string) {
  const photo = archive.find((item) => item.group === group && item.id === id && item.kind === 'photo');
  if (!photo) throw new Error(`Falta la foto ${id} de la colección ${group}`);
  return photo;
}
