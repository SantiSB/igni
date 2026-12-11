# Igni Wellness House

Sitio editorial estático de Igni Wellness House, con Astro, TypeScript y Tailwind.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
```

El proyecto fija la versión de pnpm en `package.json` y las dependencias en `pnpm-lock.yaml`. `pnpm-workspace.yaml` registra las versiones de esbuild y sharp autorizadas para ejecutar sus scripts de instalación. La portada usa renders y el logotipo del sitio público de Igni. «Una casa para volver a ti» es una propuesta de texto para revisión. El modo claro u oscuro sigue el sistema hasta que el visitante elige uno. La apertura de portada se ejecuta una vez por sesión y las transiciones entre páginas usan el enrutador de Astro.

## Arquitectura

| Directorio | Responsabilidad |
| --- | --- |
| `src/pages/` y `src/layouts/` | Rutas estáticas y composición de la página. El layout común reúne el documento, la navegación y la transición. |
| `src/components/` | Primitivas en `ui/` y componentes agrupados por experiencia o zona del sitio. |
| `src/content/` | Contenido editorial. Las fichas se validan en `src/content.config.ts`; el nombre de cada archivo Markdown define su URL. `cardOrder` controla su aparición y orden en las tarjetas. |
| `src/browser/` | Interacciones del tema, menú e intro. Cada componente registra sus listeners y los libera cuando Astro lo retira del documento. |
| `src/config/` y `src/seo/` | Datos compartidos de marca, rutas, enlaces de contacto y datos estructurados. |
| `src/styles/` | Tema de Tailwind v4, estilos base y utilidades comunes. |

### Diseño y responsive

Los valores de color se editan en `src/styles/theme.css`. Las vistas consumen utilidades semánticas como `bg-canvas`, `text-ink`, `text-muted`, `border-line` y `bg-brand`. El tema sigue la preferencia del sistema hasta que el visitante elige uno. Usa las clases sin prefijo para móvil y `layout:` o `nav:` cuando haya espacio para ampliar la composición o la navegación. Los estilos exclusivos de una pieza, como la animación de apertura, viven en su componente.

Guarda las imágenes editoriales en `src/assets/` e impórtalas al usar `SiteImage.astro`. Define el texto alternativo y los tamaños según el espacio que ocupa la imagen en cada ancho. Astro genera variantes responsivas WebP, conserva la proporción del archivo y difiere las imágenes fuera de pantalla. La portada también ofrece AVIF y tiene prioridad de carga. Las galerías abren una versión WebP grande de la imagen completa.

### SEO y verificación

`pnpm check` valida tipos de Astro y TypeScript. `pnpm build` genera el HTML prerenderizado, las imágenes responsivas, los archivos del sitemap y `robots.txt`. Los metadatos por página se emiten desde un componente común. La página 404 y las páginas sin contenido editorial llevan `noindex`. Restringir los previews compartidos mediante la configuración de hosting antes de cualquier publicación.

Mide Lighthouse móvil con `pnpm build` y `pnpm preview`. El servidor de desarrollo sirve módulos y transforma imágenes durante la visita, por lo que sus tiempos difieren de los de la compilación de producción.

## Migración editorial

Las 19 rutas del [sitemap de páginas de WordPress](https://igniwellnesshouse.com/wp-sitemap-posts-page-1.xml) se cotejaron con el sitio público. Astro conserva las 19 URLs, incluidos los fragmentos de servicios por piso y el enlace a horarios de la bio de Instagram. Horarios y planes son páginas de orientación con `noindex` mientras se integra Fitco. Los videos de portada se sirven localmente y se descargan al reproducirlos.

| URL actual | Destino o revisión | Estado |
| --- | --- | --- |
| `/` | Portada, principios, Origen, videos y galería | Migrada |
| `/cuerpo/` | Ficha de movimiento con información de Galeras | Ampliada. El origen público solo tenía título |
| `/espiritu/` | Ficha de cuidado individual y talleres | Ampliada. El origen público solo tenía título |
| `/membresias/` | Catálogo editorial de cinco membresías | Migrada. Condiciones de referencia por confirmar |
| `/nosotros/` | Manifiesto, principios, espacios, galería completa y ubicación | Migrada |
| `/ser-parte-de-zenti/` | Índice de participación y colaboración | Ampliada. El origen público solo tenía título |
| `/ser-parte-de-zenti/eres-terapeuta/` | Propuesta de colaboración y beneficios | Migrada |
| `/ser-parte-de-zenti/comunidad/` | Eventos, espacios y cocreación | Migrada. La consulta remite al WhatsApp público |
| `/ser-parte-de-zenti/terapeutas/` | Referencia al equipo y al canal de colaboración | Conservada con `noindex`. El origen no publica perfiles |
| `/blog/` | Blog | Conservada con `noindex`. El [listado público de entradas](https://igniwellnesshouse.com/wp-json/wp/v2/posts) devolvió cero artículos |
| `/servicios/` | Experiencias y servicios de los cinco niveles | Migrada |
| `/metodo-wim-hof/` | Respiración, frío y enfoque | Migrada |
| `/terapia-de-contraste/` | Sauna y baño frío | Migrada |
| `/sauna/` | Sauna | Migrada |
| `/membresia-origen/` | Cinco prácticas, beneficios y 15 preguntas frecuentes | Migrada. Condiciones de referencia por confirmar |
| `/terminos-y-condiciones/` | Dos partes del documento publicado | Migrada sin cambios de fondo |
| `/horarios/` | Consulta de horarios por WhatsApp y novedades en Instagram | URL conservada. Calendario pendiente de Fitco |
| `/tratamiento-de-datos-personales/` | Política publicada | Migrada sin cambios de fondo |
| `/planes/` | Enlace al catálogo editorial y a WhatsApp | URL conservada. Catálogo transaccional pendiente de Fitco |

### Por confirmar antes de lanzar

- Origen. El catálogo editorial menciona 150 cupos, 4 sesiones de zonas húmedas, 1 de contraste guiado, 2 pases de invitado, reserva con 72 h, 20 % en yoga y pilates, 15 % en café y una tarifa «de por vida». Su ficha específica anuncia 50 cupos, 12 sesiones de contraste, 1 invitado y menciona un compromiso inicial de 12 meses en una respuesta y de 3 meses en otras. La fecha de apertura de agosto de 2026 quedó atrás. Las cifras de la ficha se presentan como referencia y la disponibilidad y las condiciones se consultan con Igni.
- Los términos publican un NIT abreviado en la identificación inicial y otro completo en prestación del servicio. La política de datos lista un teléfono diferente del WhatsApp comercial. Se conservó el texto fuente y se requiere validación del equipo.
- Las fichas de sauna, contraste y Wim Hof conservan su propuesta y sus galerías. Las afirmaciones sanitarias fuertes del sitio anterior sobre desintoxicación, inmunidad y otros efectos se reformularon como enfoques de la experiencia.
- Antes del corte del dominio, cruzar el inventario con la exportación de WordPress y Search Console. Activar y comprobar horarios y planes con Fitco antes de sustituir el sitio público.

### Portada y galerías

Edita la composición y los enlaces de bienvenida en `HomeHero.astro`. El reflejo de luz se dibuja sobre la fotografía en `Opening.astro` y su comportamiento por sesión vive en `src/browser/opening.ts`. La fuente local Urbanist y su licencia están en `src/assets/fonts/`. El tema controla las escalas de títulos, la separación de las galerías y la duración del movimiento.

Añade fotografías al contenido editorial con su texto alternativo. `gallery-layout.ts` agrupa las imágenes en orden de lectura y `MediaGallery.astro` distribuye cada fila según la proporción original. Los enlaces oficiales se editan en `src/config/site.ts`.
