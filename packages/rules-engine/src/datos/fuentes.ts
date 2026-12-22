import type { FuenteOficial } from '@leyantilavado/types';

/**
 * Fuentes oficiales. Toda regla del motor apunta a al menos una de éstas por id.
 * El monitor regulatorio (apps/web/src/app/api/cron/monitor-fuentes) revisa
 * estas URLs y guarda el hash del contenido para detectar cambios.
 */
export const FUENTES: readonly FuenteOficial[] = [
  {
    id: 'lfpiorpi-vigente',
    nombre: 'Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita',
    emisor: 'Cámara de Diputados',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPIORPI.pdf',
    descripcion:
      'Texto vigente de la ley, compilado por la Cámara de Diputados. Incluye la reforma publicada el 16 de julio de 2025.',
    fechaPublicacion: '2025-07-16',
  },
  {
    id: 'dof-reglamento-2026',
    nombre: 'Reforma al Reglamento de la LFPIORPI',
    emisor: 'DOF',
    url: 'https://dof.gob.mx/nota_detalle.php?codigo=5783547&fecha=27/03/2026',
    descripcion:
      'Decreto por el que se reforma el Reglamento de la LFPIORPI, publicado en el Diario Oficial de la Federación.',
    fechaPublicacion: '2026-03-27',
  },
  {
    id: 'dof-acuerdo-115-2026',
    nombre: 'Acuerdo 115/2026',
    emisor: 'DOF',
    url: 'https://dof.gob.mx/nota_detalle.php?codigo=5795797&fecha=07/08/2026',
    descripcion:
      'Acuerdo publicado en el Diario Oficial de la Federación el 7 de agosto de 2026, relacionado con las obligaciones en materia de prevención de lavado de dinero.',
    fechaPublicacion: '2026-08-07',
  },
  {
    id: 'dof-resolucion-formatos-avisos-2026',
    nombre: 'Resolución que modifica los formatos oficiales de los Avisos e Informes',
    emisor: 'DOF',
    url: 'https://dof.gob.mx/nota_detalle.php?codigo=5799445&fecha=24/09/2026',
    descripcion:
      'Resolución de la Unidad de Inteligencia Financiera publicada en el Diario Oficial de la Federación el 24 de septiembre de 2026. Reforma los Anexos 1 a 16 y adiciona el 12-C (personas facilitadoras) y el 14-A. Sus transitorios fijan el 1 de junio de 2027 para los formatos nuevos y para el aviso de 24 horas.',
    fechaPublicacion: '2026-09-24',
  },
  {
    id: 'dof-resolucion-alta-registro-2026',
    nombre: 'Resolución que modifica el formato oficial para el alta y registro',
    emisor: 'DOF',
    url: 'https://dof.gob.mx/nota_detalle.php?codigo=5799444&fecha=24/09/2026',
    descripcion:
      'Resolución de la Unidad de Inteligencia Financiera publicada en el Diario Oficial de la Federación el 24 de septiembre de 2026. Reforma los Anexos A y B del alta y registro. En vigor el 1 de febrero de 2027; para las personas facilitadoras, el 1 de junio de 2027.',
    fechaPublicacion: '2026-09-24',
  },
  {
    id: 'sat-facilitadores',
    nombre: 'Personas facilitadoras — Portal de Prevención de Lavado de Dinero',
    emisor: 'SAT',
    url: 'https://sppld.sat.gob.mx/pld/interiores/facilitadores.html',
    descripcion:
      'Página del portal para la actividad del art. 17, fracción XII, Apartado D, con su guía «¿Qué debo saber?», instructivo, esquema XSD y plantillas. Publicada tras la Resolución de formatos del 24 de septiembre de 2026.',
    fechaPublicacion: '2026-09-24',
  },
  {
    id: 'sat-marco-normativo',
    nombre: 'Marco normativo PLD — SAT',
    emisor: 'SAT',
    url: 'https://sppld.sat.gob.mx/pld/interiores/marco.html',
    descripcion:
      'Compilación del marco normativo aplicable a actividades vulnerables publicada por el SAT.',
  },
  {
    id: 'sat-umbrales',
    nombre: 'Tabla de umbrales de identificación y aviso — SAT',
    emisor: 'SAT',
    url: 'https://sppld.sat.gob.mx/pld/interiores/umbrales.html',
    descripcion:
      'Tabla oficial del SAT con los umbrales de identificación y de aviso por actividad vulnerable.',
  },
  {
    id: 'sppld-portal',
    nombre: 'Portal de Prevención de Lavado de Dinero (SPPLD)',
    emisor: 'SAT',
    url: 'https://sppld.sat.gob.mx/',
    descripcion:
      'Portal donde los sujetos obligados se dan de alta, presentan avisos e informes en ceros.',
  },
  {
    id: 'shcp-comunicado-80-2026',
    nombre: 'Comunicado No. 80 — Certificación en materia de prevención de operaciones con recursos de procedencia ilícita',
    emisor: 'SHCP',
    url: 'https://www.gob.mx/shcp/prensa/comunicado-no-80',
    descripcion:
      'Comunicado de la SHCP del 2 de octubre de 2026: la UIF informa que en 2026 no habrá proceso de certificación y que la convocatoria será para 2027.',
    fechaPublicacion: '2026-10-02',
  },
  {
    id: 'dof-ley-economia-digital-2026',
    nombre: 'Ley de Economía Digital para Pagos Digitales y Electrónicos',
    emisor: 'Cámara de Diputados',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/doc/LEDPDE.doc',
    descripcion:
      'Publicada en el DOF el 4 de noviembre de 2026 y en vigor al día siguiente. No reforma la LFPIORPI.',
    fechaPublicacion: '2026-11-04',
  },
  {
    id: 'dof-lif-2027',
    nombre: 'Ley de Ingresos de la Federación para el ejercicio fiscal de 2027',
    emisor: 'Cámara de Diputados',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/doc/LIF_2027.doc',
    descripcion:
      'Publicada en el DOF el 13 de noviembre de 2026. IVA opcional del 7 % para RESICO y repatriación de capitales.',
    fechaPublicacion: '2026-11-13',
  },
  {
    id: 'dof-acuerdo-177-2026',
    nombre: 'Acuerdo 177/2026 de la SHCP: sectores estratégicos de la Ley de Economía Digital',
    emisor: 'DOF',
    url: 'https://dof.gob.mx/abrirPDF.php?archivo=27112026-MAT.pdf&anio=2026&repo=repositorio/',
    descripcion:
      'Publicado el 27 de noviembre de 2026: gasolinas y diésel, y cobro de peajes. Edición matutina completa en PDF (60 MB).',
    fechaPublicacion: '2026-11-27',
  },
  {
    id: 'shcp-nota-pago-digital-2026',
    nombre: 'Nota informativa de la SHCP y la ATDT sobre pagos digitales en gasolineras y peajes',
    emisor: 'SHCP',
    url: 'https://www.gob.mx/shcp/prensa/325390',
    descripcion:
      'Comunicado del 28 de noviembre de 2026: el efectivo no se elimina el 18 de diciembre y la adopción será gradual a lo largo de 2027.',
    fechaPublicacion: '2026-11-28',
  },
  {
    id: 'gafi-mer-mexico-2026',
    nombre: 'Informe de Evaluación Mutua de México 2026 (GAFI/GAFILAT)',
    emisor: 'Otro',
    url: 'https://www.fatf-gafi.org/en/publications/Mutualevaluations/mexico-mer-2026.html',
    descripcion:
      'Publicado el 17 de diciembre de 2026. Calificaciones de cumplimiento técnico y de efectividad del régimen antilavado de México.',
    fechaPublicacion: '2026-12-17',
  },
  {
    id: 'inegi-uma',
    nombre: 'Unidad de Medida y Actualización (UMA) — INEGI',
    emisor: 'INEGI',
    url: 'https://www.inegi.org.mx/temas/uma/',
    descripcion:
      'Valores diario, mensual y anual de la UMA publicados por el INEGI. Entran en vigor el 1 de febrero de cada año.',
  },
];

export const FUENTES_POR_ID: Record<string, FuenteOficial> = Object.fromEntries(
  FUENTES.map((f) => [f.id, f]),
);
