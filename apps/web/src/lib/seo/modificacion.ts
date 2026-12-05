import { datos } from '@leyantilavado/rules-engine';
import { ACTUALIZADO_ANALISIS, ANALISIS } from '@/content/analisis';
import { ARTICULOS, LEY_PUBLICADA_EN } from '@/content/ley';
import { ACTIVIDADES_CON_PAGINA } from '@/content/cambios-por-actividad';

/** Día en que el contenido de las páginas listadas al final de `POR_RUTA` cambió. */
const CAMBIO_RESOLUCIONES_UIF = '2026-10-04';
/** 3-nov-2026: estado de la votación del Paquete Económico y comunicado 80 de la UIF. */
const CAMBIO_VOTACIONES = '2026-11-03';
const CAMBIO_PUBLICACION_2027 = '2026-12-04';

/* ────────────────────────────────────────────────────────────────────────────
 * Una sola respuesta a «cuándo cambió esta página».
 *
 * El sitemap la contestaba por dataset —fino y correcto— y el JSON-LD la
 * contestaba con una constante global. Resultado en producción: /umbrales
 * declaraba `dateModified: 2026-09-01` en su schema y `lastmod: 2026-08-11`
 * en el sitemap. Son dos respuestas distintas a la misma pregunta, sobre la
 * misma URL, emitidas por el mismo sitio. Un buscador que ve eso no elige la
 * buena: deja de creer las dos, y `lastmod` sólo sirve mientras se le cree.
 *
 * Este módulo es ahora el único que lo decide, y del que beben los dos.
 *
 * ── Por qué el respaldo es SIN_CAMBIOS_DESDE y no ULTIMA_MODIFICACION ──────
 *
 * Sería cómodo que toda ruta sin dato propio heredara la última modificación
 * del corpus, pero eso hace que un cambio en un dataset anuncie como
 * modificadas páginas que nadie tocó —incluidas /nosotros o /contacto, que no
 * dependen del corpus—. El respaldo es la fecha base: «esta página no se ha
 * movido desde entonces», que es la verdad hasta que alguien la mueva.
 * ────────────────────────────────────────────────────────────────────────── */

type ConProcedencia = {
  procedencia: { ultimaRevision: string; ultimaModificacion?: string };
};

/** Para el sitemap importa cuándo **cambió** el dato, no cuándo se revisó. */
export function modificadoEn(item: ConProcedencia): string {
  return item.procedencia.ultimaModificacion ?? item.procedencia.ultimaRevision;
}

/** Modificación más reciente de un conjunto de datos del motor. */
export function revisionDe(items: readonly ConProcedencia[]): string {
  let max = '';
  for (const item of items) {
    const f = modificadoEn(item);
    if (f > max) max = f;
  }
  return max || datos.ULTIMA_MODIFICACION;
}

const obligacionesPublicadas = datos.OBLIGACIONES.filter(
  (o) => o.estado === 'publicado' || o.estado === 'revisado',
);

const REV_UMBRALES = revisionDe(datos.UMBRALES_PUBLICADOS);
const REV_ACTIVIDADES = revisionDe(datos.ACTIVIDADES_PUBLICABLES);
const REV_EFECTIVO = revisionDe(datos.REGLAS_EFECTIVO_PUBLICADAS);
const REV_SANCIONES = revisionDe(datos.SANCIONES);
const REV_CALENDARIO = revisionDe(datos.CALENDARIO);
const REV_OBLIGACIONES = revisionDe(obligacionesPublicadas);
/** La UMA se muestra en /umbrales y en su calculadora, no sólo en su tabla. */
const REV_UMA = revisionDe(datos.VALORES_UMA);

/** Rutas cuyo contenido depende de un dataset concreto del motor. */
const POR_RUTA: Record<string, string> = {
  // /umbrales publica la tabla de umbrales Y la serie de la UMA: le toca la
  // más reciente de las dos, porque cualquiera de ellas cambia la página.
  '/umbrales': REV_UMBRALES > REV_UMA ? REV_UMBRALES : REV_UMA,
  '/actividades-vulnerables': REV_ACTIVIDADES,
  '/obligaciones': REV_OBLIGACIONES,
  '/guia-aviso': REV_OBLIGACIONES,
  '/limites-efectivo': REV_EFECTIVO,
  '/multas': REV_SANCIONES,
  '/requerimiento-sat': REV_SANCIONES,
  '/calendario-cumplimiento': REV_CALENDARIO,
  '/exigibilidad': REV_CALENDARIO,
  '/herramientas/calculadora-uma': REV_UMA,
  '/herramientas/calculadora-umbrales': REV_UMBRALES,
  '/herramientas/limites-efectivo': REV_EFECTIVO,
  '/herramientas/calculadora-multas': REV_SANCIONES,
  ...Object.fromEntries(
    datos.ACTIVIDADES.map((a) => [`/actividades-vulnerables/${a.slug}`, modificadoEn(a)]),
  ),
  ...Object.fromEntries(
    obligacionesPublicadas.map((o) => [`/obligaciones/${o.slug}`, modificadoEn(o)]),
  ),
  // Los análisis no dependen del corpus: llevan su propia fecha de revisión.
  // Sin esta entrada caerían en SIN_CAMBIOS_DESDE y declararían un
  // `dateModified` ANTERIOR a su `datePublished`, que es una fecha imposible.
  '/analisis': ACTUALIZADO_ANALISIS,
  ...Object.fromEntries(ANALISIS.map((a) => [`/analisis/${a.slug}`, ACTUALIZADO_ANALISIS])),
  // Misma razón que los análisis: sin esta entrada, la capa /ley heredaría
  // SIN_CAMBIOS_DESDE y su `dateModified` quedaría antes de su publicación.
  '/ley': LEY_PUBLICADA_EN,
  ...Object.fromEntries(ARTICULOS.map((a) => [`/ley/${a.slug}`, LEY_PUBLICADA_EN])),

  /*
   * 4-oct-2026. Dos cambios de contenido que no viven en un dataset del motor
   * y por eso no mueven su fecha solos:
   *
   * - Las resoluciones de formatos de la UIF (DOF 24-09-2026) cambiaron lo que
   *   estas páginas DICEN sobre el aviso de 24 horas, los formatos y las
   *   personas facilitadoras. El calendario, los umbrales del Apartado D y la
   *   ficha de facilitadoras sí llevan la fecha en su procedencia y no
   *   necesitan estar aquí.
   * - `/que-cambio` pasó de 22 páginas a 4 y las que quedan se reescribieron.
   *
   * Van al final a propósito: pisan la fecha del dataset para las rutas que
   * además dependen de uno (`/guia-aviso`, la obligación del aviso de 24 h).
   */
  ...Object.fromEntries(
    [
      '/',
      '/acuerdo-115-2026',
      '/preguntas-frecuentes',
      '/guia-aviso',
      '/obligaciones/operaciones-inusuales',
      '/reforma-ley-antilavado-2026',
      '/metodologia-editorial',
      '/herramientas/plan-30-noviembre',
      '/fuentes-oficiales',
      '/actualizaciones',
      '/tramites/alta-y-registro',
      '/que-cambio',
      ...ACTIVIDADES_CON_PAGINA.map((a) => `/que-cambio/${a.slug}`),
    ].map((ruta) => [ruta, CAMBIO_RESOLUCIONES_UIF]),
  ),
  // Van después: pisan la fecha de 4-oct para las rutas que cambiaron de nuevo.
  ...Object.fromEntries(
    ['/actualizaciones', '/fuentes-oficiales', '/metodologia-editorial'].map((ruta) => [
      ruta,
      CAMBIO_VOTACIONES,
    ]),
  ),
  // 4-dic-2026: publicación del Paquete Económico y Acuerdo 115/2026 ya en vigor.
  ...Object.fromEntries(
    [
      '/',
      '/actualizaciones',
      '/fuentes-oficiales',
      '/acuerdo-115-2026',
      '/preguntas-frecuentes',
      '/exigibilidad',
      '/calendario-cumplimiento',
      '/herramientas/plan-30-noviembre',
    ].map((ruta) => [ruta, CAMBIO_PUBLICACION_2027]),
  ),
};

/** Cuándo cambió por última vez el contenido de esta ruta. */
export function modificadoDeRuta(ruta: string): string {
  return POR_RUTA[ruta] ?? datos.SIN_CAMBIOS_DESDE;
}
