import reception from '../assets/casa.png';
import movementRoom from '../assets/movimiento.png';
import sauna from '../assets/sauna.png';
import consultationRoom from '../assets/terapias.png';

const imported = import.meta.glob<ImageMetadata>('../assets/wordpress/*.{png,jpg}', {
  eager: true,
  import: 'default',
});

const equivalents: Record<string, ImageMetadata> = {
  'Wellness_5-Cafe.png': reception,
  'Igni_Espacios08.png': movementRoom,
  'Sauna-Pre.png': sauna,
  'Wellness_1-Consultorio.png': consultationRoom,
};

export function sourceImage(file: string) {
  const image = equivalents[file] ?? imported[`../assets/wordpress/${file}`];
  if (!image) throw new Error(`Falta el archivo de medios de Igni: ${file}`);
  return image;
}

export interface GalleryImage {
  file: string;
  alt: string;
}
