/**
 * Análisis: reformas del Paquete Económico 2027, leídas en su texto oficial.
 *
 * Nacieron el 11-sep-2026 como análisis de iniciativas y se actualizaron el
 * 4-dic-2026 contra los textos publicados: Ley de Economía Digital (DOF
 * 4-nov), Ley de Ingresos 2027 y reforma a la LISR (DOF 13-nov) y Acuerdo
 * 177/2026 de Hacienda (DOF 27-nov).
 *
 * La regla es la del resto del sitio: cada afirmación sale del documento
 * oficial y se cita por artículo; lo que todavía no se ha publicado se dice
 * que falta; y lo que el texto no resuelve se declara como pregunta abierta.
 *
 * Las cifras fiscales viven aquí, una sola vez, con su fuente. No son del
 * corpus de la LFPIORPI —son de otra ley— y por eso no están en el motor.
 */

export interface Fuente {
  nombre: string;
  url: string;
  /** Qué parte del documento sostiene el análisis. */
  detalle: string;
}

export interface Analisis {
  slug: string;
  /** El H1: puede ser largo. */
  titulo: string;
  /** El del buscador: ≤ 60 caracteres, lo verifica `sitio.test.ts`. */
  tituloSEO: string;
  /** ≤ 160 caracteres. */
  descripcionSEO: string;
  publicadoEn: string;
  etiquetas: readonly {
    texto: string;
    tono?: 'neutro' | 'marino' | 'petroleo' | 'ambar' | 'rojo' | 'verde';
  }[];
  respuestaDirecta: string;
  entradilla: string;
  /** Los `id` tienen que coincidir con las `Seccion` del cuerpo. */
  indice: readonly { id: string; titulo: string }[];
  fuentes: readonly Fuente[];
  relacionados: readonly {
    titulo: string;
    enlaces: readonly { etiqueta: string; href: string; descripcion?: string }[];
  }[];
}

/* ── Fechas de publicación ────────────────────────────────────────────────── */

/**
 * DOF: Ley de Economía Digital el 4-nov (en vigor al día siguiente); Ley de
 * Ingresos 2027 y reforma a la LISR el 13-nov (en vigor el 1-ene-2027);
 * Acuerdo 177/2026 de Hacienda el 27-nov.
 */
export const PUBLICACION = {
  presentacion: '2026-09-08',
  economiaDigital: '2026-11-04',
  economiaDigitalVigor: '2026-11-05',
  paquete: '2026-11-13',
  paqueteVigor: '2027-01-01',
  acuerdo177: '2026-11-27',
} as const;

/** Día en que los análisis se contrastaron con los textos publicados. */
export const ACTUALIZADO_ANALISIS = '2026-12-04';

/* ── RESICO: 2026 y 2027 ──────────────────────────────────────────────────── */

/**
 * `limite2026`: LISR vigente hasta el 31-dic-2026, arts. 113-E y 206.
 * `limite2027`: decreto de reforma a la LISR (DOF 13-nov-2026), en vigor el
 * 1-ene-2027.
 *
 * Las tasas NO cambian: el decreto sólo lleva a 5,000,000 el monto máximo al
 * que aplica la tasa del 2.50 %.
 */
export const RESICO = {
  fisicas: { limite2026: 3_500_000, limite2027: 5_000_000 },
  morales: { limite2026: 35_000_000, limite2027: 50_000_000 },
  sectorPrimario: { en2026: 900_000, en2027: 1_000_000 },
  /** Art. 113-J: la persona moral que paga retiene este porcentaje. */
  retencionMorales: 0.0125,
  /** Exposición de motivos de la iniciativa (Anexo E). */
  contribuyentes: 4_400_000,
  /** Exposición de motivos: de 206 mil empresas que sí pagan ISR, el 70 %… */
  empresasQuePaganIsr: 206_000,
  proporcionQuePagaMenos: 0.7,
  /** Tabla anual del art. 113-F hasta 2026; en 2027 el último tramo llega a 5 millones. */
  tablaAnual: [
    { hasta: 300_000, tasa: 0.01 },
    { hasta: 600_000, tasa: 0.011 },
    { hasta: 1_000_000, tasa: 0.015 },
    { hasta: 2_500_000, tasa: 0.02 },
    { hasta: 3_500_000, tasa: 0.025 },
  ],
  /** Art. 209, apartado A: porcientos máximos de deducción de inversiones. */
  deduccionInversiones: [
    { concepto: 'Cargos diferidos', en2026: 0.05, en2027: 0.1 },
    { concepto: 'Erogaciones en periodos preoperativos', en2026: 0.1, en2027: 0.2 },
    { concepto: 'Regalías y asistencia técnica', en2026: 0.15, en2027: 0.3 },
  ],
} as const;

/**
 * Tasa del RESICO para personas físicas según el ingreso anual.
 *
 * `null` significa fuera del régimen: en 2026, cualquier ingreso por encima de
 * 3.5 millones; en 2027, por encima de 5. Entre los dos, 2027 aplica la tasa
 * del último tramo, porque lo único que hace es estirarlo. La tasa del tramo
 * se aplica a TODO el ingreso.
 */
export function tasaResico(ingreso: number, limite: number): number | null {
  if (ingreso > limite) return null;
  for (const t of RESICO.tablaAnual) if (ingreso <= t.hasta) return t.tasa;
  return RESICO.tablaAnual[RESICO.tablaAnual.length - 1]!.tasa;
}

/* ── IVA opcional del 7 % (LIF 2027, art. 25, fr. XVIII) ──────────────────── */

/** Tasa de la opción. */
export const TASA_OPCIONAL = 7;
/** Tasa general del IVA (LIVA, art. 1o.). */
export const TASA_GENERAL = 16;
/**
 * Fracción del IVA que retiene una persona moral a una física por honorarios,
 * comisión o uso o goce de bienes (RLIVA, art. 3, fr. I).
 */
export const FRACCION_RETENCION = 2 / 3;

/**
 * Proporción compras / ventas (ambas sin IVA) en la que las dos mecánicas
 * cuestan lo mismo. Por debajo, la opción del 7 % es más barata.
 *
 *   tasa × (ventas − compras) = 7 × ventas   ⇒   compras / ventas = (tasa − 7) / tasa
 *
 * Con 16 % da 9/16 = 0.5625. Con 8 % da 1/8 = 0.125.
 */
export function puntoDeEquilibrio(tasa: number = TASA_GENERAL): number {
  return (tasa - TASA_OPCIONAL) / tasa;
}

/** IVA a cargo con la mecánica normal: trasladado menos acreditable. */
export function ivaNormal(ventas: number, compras: number, tasa: number = TASA_GENERAL): number {
  // Se multiplica antes de dividir para no arrastrar decimales binarios:
  // 0.16 × 90,000 da 14,400.000000000002; 16 × 90,000 / 100 da 14,400.
  return (tasa * (ventas - compras)) / 100;
}

/** IVA a cargo con la opción: 7 % de lo cobrado, sin acreditar nada. */
export function ivaOpcional(ventas: number): number {
  return (TASA_OPCIONAL * ventas) / 100;
}

/**
 * Cuánto excede lo retenido por una persona moral al 7 % que se pagaría con
 * la opción. Positivo significa que la retención ya supera el impuesto, y la
 * fracción XVIII no dice qué pasa con esa diferencia.
 */
export function excedenteRetencion(honorarios: number, tasa: number = TASA_GENERAL): number {
  return (FRACCION_RETENCION * tasa * honorarios) / 100 - ivaOpcional(honorarios);
}

/** Casos de la tabla del análisis. Ventas y compras mensuales, sin IVA. */
export const CASOS_IVA: readonly { perfil: string; ventas: number; compras: number }[] = [
  { perfil: 'Servicios con pocos insumos', ventas: 100_000, compras: 10_000 },
  { perfil: 'Servicio con insumos', ventas: 100_000, compras: 30_000 },
  { perfil: 'Punto de equilibrio', ventas: 100_000, compras: 100_000 * puntoDeEquilibrio() },
  { perfil: 'Reventa con margen corto', ventas: 100_000, compras: 70_000 },
];

/* ── Ley de Economía Digital y repatriación (LIF 2027, transitorio 23) ────── */

/** Encuesta Nacional de Inclusión Financiera 2024, citada en la exposición de motivos. */
export const ENIF = {
  efectivoFrecuente: { antes: 0.901, despues: 0.852 },
  transferenciasYApps: { antes: 0.016, despues: 0.044 },
  periodo: '2021 a 2024',
  anioAntes: 2021,
  anioDespues: 2024,
  montoCompra: 500,
} as const;

export const REPATRIACION = {
  tasa: 0.075,
  mantenidosHasta: '2026-09-08',
  retornarHasta: '2027-12-31',
  aniosInvertidos: 3,
  diasParaPagar: 15,
} as const;

/* ── Formato ──────────────────────────────────────────────────────────────── */

const MXN = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});
const MXN_EXACTO = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const PCT = new Intl.NumberFormat('es-MX', { style: 'percent', maximumFractionDigits: 2 });
const PCT_TABLA = new Intl.NumberFormat('es-MX', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const pesos = (n: number) => MXN.format(n);
export const pesosExactos = (n: number) => MXN_EXACTO.format(n);
/**
 * `Intl` en es-MX escribe «30%» pegado; el resto del sitio escribe «7 %», con
 * espacio. Se normaliza a espacio de NO separación: además de coincidir, impide
 * que el número y su signo acaben en renglones distintos.
 */
const conEspacio = (s: string) => s.replace(/\s?%/, '\u00a0%');
export const porcentaje = (fraccion: number) => conEspacio(PCT.format(fraccion));
/** Con dos decimales fijos, como vienen en la tabla de la ley. */
export const tasaDeTabla = (fraccion: number) => conEspacio(PCT_TABLA.format(fraccion));
export const millones = (n: number) => `${(n / 1_000_000).toLocaleString('es-MX')} millones`;

/* ── Fuentes ──────────────────────────────────────────────────────────────── */

const GACETA = 'https://gaceta.diputados.gob.mx/PDF/66/2026/sep/20260908';

const F = {
  indiceGaceta: {
    nombre: 'Gaceta Parlamentaria, 8 de septiembre de 2026 — índice del Paquete Económico 2027',
    url: 'https://gaceta.diputados.gob.mx/Gaceta/66/2026/sep/20260908.html',
    detalle: 'Lista de las iniciativas presentadas, anexos A a N. Ninguna reforma la LFPIORPI.',
  },
  lisr2027: {
    nombre: 'Decreto que reforma la Ley del Impuesto sobre la Renta (DOF 13-11-2026)',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lisr/LISR_ref09_13nov26.doc',
    detalle:
      'Límites de 5 y 50 millones, reingreso, régimen opcional para morales, art. 209 y vigencia del 1 de enero de 2027.',
  },
  lisrIniciativa: {
    nombre: 'Iniciativa que reforma la Ley del Impuesto sobre la Renta (Anexo E)',
    url: `${GACETA}-E.pdf`,
    detalle: 'Exposición de motivos: las cifras con las que Hacienda justificó el cambio.',
  },
  lif2027: {
    nombre: 'Ley de Ingresos de la Federación para 2027 (DOF 13-11-2026)',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/doc/LIF_2027.doc',
    detalle: 'Art. 25, fracción XVIII (IVA del 7 %) y transitorio vigésimo tercero (repatriación).',
  },
  cgpe2027: {
    nombre: 'Criterios Generales de Política Económica 2027 (Anexo C)',
    url: `${GACETA}-C.pdf`,
    detalle: 'Resumen oficial de las medidas para micro y pequeñas empresas.',
  },
  economiaDigital: {
    nombre: 'Ley de Economía Digital para Pagos Digitales y Electrónicos (DOF 04-11-2026)',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/doc/LEDPDE.doc',
    detalle: 'Arts. 1 a 22 y transitorios.',
  },
  acuerdo177: {
    nombre: 'Acuerdo 177/2026 de la SHCP: sectores estratégicos (DOF 27-11-2026)',
    url: 'https://dof.gob.mx/abrirPDF.php?archivo=27112026-MAT.pdf&anio=2026&repo=repositorio/',
    detalle: 'Edición matutina (PDF de 60 MB): artículos primero a cuarto y transitorios.',
  },
  economiaDigitalIniciativa: {
    nombre: 'Iniciativa de la Ley de Economía Digital (Anexo G)',
    url: `${GACETA}-G.pdf`,
    detalle: 'Exposición de motivos: las cifras de uso del efectivo.',
  },
  lisr: {
    nombre: 'Ley del Impuesto sobre la Renta, texto consolidado (Cámara de Diputados)',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf',
    detalle: 'Arts. 113-E a 113-J (personas físicas) y 206 a 215 (personas morales).',
  },
  liva: {
    nombre: 'Ley del Impuesto al Valor Agregado, texto vigente',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LIVA.pdf',
    detalle: 'Art. 1o. (el IVA no forma parte del valor) y art. 1o.-A (quién retiene).',
  },
  rliva: {
    nombre: 'Reglamento de la Ley del IVA',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LIVA_250914.pdf',
    detalle: 'Art. 3, fracción I: retención de dos terceras partes del IVA.',
  },
  lfpiorpi: {
    nombre: 'Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita',
    url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPIORPI.pdf',
    detalle: 'Arts. 17 (actividades vulnerables) y 32 (límites de efectivo). Última reforma DOF 16-07-2025.',
  },
} satisfies Record<string, Fuente>;

/* ── Los análisis ─────────────────────────────────────────────────────────── */

const PUBLICADO = '2026-09-11';

const EN_DOF_13 = { texto: 'Publicada en el DOF: 13 nov 2026', tono: 'verde' } as const;

export const ANALISIS: readonly Analisis[] = [
  {
    slug: 'resico-2027-paquete-economico',
    titulo: 'RESICO 2027: qué cambia con la reforma publicada, con la ley en la mano',
    tituloSEO: 'RESICO 2027: qué cambió en la ley publicada',
    descripcionSEO:
      'Desde 2027: límite de 5 millones para personas físicas y 50 para morales, reingreso y régimen opcional. Qué dice la ley y qué sigue igual.',
    publicadoEn: PUBLICADO,
    etiquetas: [
      EN_DOF_13,
      { texto: 'En vigor: 1 ene 2027', tono: 'ambar' },
      { texto: 'LISR, arts. 113-E, 206 y 209', tono: 'marino' },
    ],
    respuestaDirecta:
      'Sí, ya es ley: la reforma a la LISR se publicó en el DOF el 13 de noviembre de 2026 y rige desde el 1 de enero de 2027. Sube el límite del RESICO de 3.5 a 5 millones de pesos para personas físicas y de 35 a 50 millones para personas morales, vuelve opcional el régimen para las morales, permite regresar a quien lo perdió por incumplir y deja las tasas igual, de 1 % a 2.5 %. Hasta el 31 de diciembre de 2026 siguen las reglas anteriores. No cambia nada de la Ley Antilavado.',
    entradilla:
      'Qué es el Régimen Simplificado de Confianza en 2026, qué cambia en 2027 y qué no se mueve, citado artículo por artículo.',
    indice: [
      { id: 'estado', titulo: 'Primero: desde cuándo' },
      { id: 'hoy', titulo: 'Cómo funciona el RESICO en 2026' },
      { id: 'cambios', titulo: 'Qué cambia en 2027' },
      { id: 'igual', titulo: 'Lo que sigue igual' },
      { id: 'por-que', titulo: 'Por qué lo propone Hacienda' },
      { id: 'antilavado', titulo: 'Y la Ley Antilavado' },
    ],
    fuentes: [F.lisr2027, F.lisr, F.lisrIniciativa, F.cgpe2027, F.lfpiorpi, F.indiceGaceta],
    relacionados: [
      {
        titulo: 'Del mismo paquete',
        enlaces: [
          { etiqueta: 'El IVA del 7 % para RESICO', href: '/analisis/iva-7-por-ciento-resico' },
          { etiqueta: 'Ley de Economía Digital y efectivo', href: '/analisis/ley-economia-digital-efectivo' },
        ],
      },
      {
        titulo: 'Si además haces actividad vulnerable',
        enlaces: [
          { etiqueta: 'Descubre si la Ley Antilavado te aplica', href: '/herramientas/cuestionario' },
          { etiqueta: 'Arrendamiento: fracción XV', href: '/actividades-vulnerables/arrendamiento-inmuebles' },
        ],
      },
      {
        titulo: 'Efectivo',
        enlaces: [{ etiqueta: 'Límites de efectivo del art. 32', href: '/limites-efectivo' }],
      },
    ],
  },
  {
    slug: 'iva-7-por-ciento-resico',
    titulo: 'IVA del 7 % para RESICO en 2027: cómo funciona y cuándo te conviene, con la cuenta hecha',
    tituloSEO: 'IVA del 7 % para RESICO: cuándo conviene y cuándo no',
    descripcionSEO:
      'Ley de Ingresos 2027: pagar IVA al 7 % sin acreditar. Conviene si tus compras con IVA son menos del 56.25 % de tus ventas.',
    publicadoEn: PUBLICADO,
    etiquetas: [
      EN_DOF_13,
      { texto: 'LIF 2027, art. 25, fr. XVIII', tono: 'marino' },
      { texto: 'Opcional, en vigor el 1 ene 2027', tono: 'ambar' },
    ],
    respuestaDirecta:
      'Ya es ley: está en la Ley de Ingresos 2027 (art. 25, fracción XVIII), publicada en el DOF el 13 de noviembre de 2026, y se aplica desde el 1 de enero de 2027. No es una reforma a la Ley del IVA: quien tribute en RESICO puede pagar cada mes el 7 % de lo que efectivamente cobró, en lugar de restar el IVA de sus compras. A tus clientes les sigues cobrando el IVA normal. Te conviene si tus compras con IVA pesan menos del 56.25 % de tus ventas; si pesan más, pagarías de más. Una vez elegida, no se cambia en el año.',
    entradilla:
      'La mecánica exacta de la fracción XVIII, la cuenta para saber si te conviene y tres situaciones en las que la respuesta no es la que parece.',
    indice: [
      { id: 'que-dice', titulo: 'Qué dice exactamente' },
      { id: 'cuenta', titulo: 'La cuenta: cuándo te conviene' },
      { id: 'trampas', titulo: 'Tres casos para mirar dos veces' },
      { id: 'todo-el-ano', titulo: 'Se decide para todo el año' },
      { id: 'antilavado', titulo: '¿Y la Ley Antilavado?' },
    ],
    fuentes: [F.lif2027, F.cgpe2027, F.liva, F.rliva, F.indiceGaceta],
    relacionados: [
      {
        titulo: 'Del mismo paquete',
        enlaces: [
          { etiqueta: 'RESICO 2027: qué cambia', href: '/analisis/resico-2027-paquete-economico' },
          { etiqueta: 'Ley de Economía Digital y efectivo', href: '/analisis/ley-economia-digital-efectivo' },
        ],
      },
      {
        titulo: 'Efectivo',
        enlaces: [
          { etiqueta: 'Límites de efectivo del art. 32', href: '/limites-efectivo' },
          { etiqueta: 'Verificador de efectivo', href: '/herramientas/limites-efectivo' },
        ],
      },
      {
        titulo: 'Si además haces actividad vulnerable',
        enlaces: [{ etiqueta: 'Descubre si la Ley Antilavado te aplica', href: '/herramientas/cuestionario' }],
      },
    ],
  },
  {
    slug: 'ley-economia-digital-efectivo',
    titulo: 'Ley de Economía Digital: el efectivo, las gasolineras y las casetas, y qué no cambia de la Ley Antilavado',
    tituloSEO: 'Ley de Economía Digital: efectivo, gasolina y casetas',
    descripcionSEO:
      'En vigor. Hacienda señaló gasolinas, diésel y peajes para que el pago digital pueda ser la única vía. No toca los límites de la Ley Antilavado.',
    publicadoEn: PUBLICADO,
    etiquetas: [
      { texto: 'En vigor desde el 5 nov 2026', tono: 'verde' },
      { texto: 'Acuerdo 177/2026: gasolina y peajes', tono: 'ambar' },
      { texto: 'No reforma la LFPIORPI', tono: 'marino' },
    ],
    respuestaDirecta:
      'La ley está en vigor desde el 5 de noviembre de 2026 y no prohíbe el efectivo en general ni fija un monto: los negocios «podrán» aceptar pagos digitales. El 27 de noviembre, Hacienda determinó dos actividades donde el pago digital podrá ser la única forma de pago: la venta al público de gasolinas y diésel y el cobro de peajes (Acuerdo 177/2026). Faltan las reglas y la transición de cada sector. La ley no menciona la Ley Antilavado: los límites de efectivo del artículo 32 y las obligaciones de identificar y avisar siguen igual.',
    entradilla:
      'Lo que la ley dice artículo por artículo, frente a los titulares, qué sectores señaló Hacienda y cómo convive con las reglas de efectivo que ya existen.',
    indice: [
      { id: 'titulares', titulo: 'Titulares contra texto' },
      { id: 'articulo-13', titulo: 'El artículo 13 y los dos sectores' },
      { id: 'no-trae', titulo: 'Lo que la ley no trae' },
      { id: 'antilavado', titulo: 'Qué no cambia de la Ley Antilavado' },
      { id: 'repatriacion', titulo: 'Otra pieza del paquete: repatriar al 7.5 %' },
      { id: 'cifras', titulo: 'Las cifras detrás' },
    ],
    fuentes: [F.economiaDigital, F.acuerdo177, F.lif2027, F.lfpiorpi, F.economiaDigitalIniciativa],
    relacionados: [
      {
        titulo: 'Efectivo',
        enlaces: [
          { etiqueta: 'Límites de efectivo del art. 32', href: '/limites-efectivo' },
          { etiqueta: 'Verificador de efectivo', href: '/herramientas/limites-efectivo' },
        ],
      },
      {
        titulo: 'Del mismo paquete',
        enlaces: [
          { etiqueta: 'RESICO 2027: qué cambia', href: '/analisis/resico-2027-paquete-economico' },
          { etiqueta: 'El IVA del 7 % para RESICO', href: '/analisis/iva-7-por-ciento-resico' },
        ],
      },
      {
        titulo: 'Obligaciones que no dependen del medio de pago',
        enlaces: [
          { etiqueta: 'Umbrales de identificación y aviso', href: '/umbrales' },
          { etiqueta: 'Calculadora de umbrales', href: '/herramientas/calculadora-umbrales' },
        ],
      },
    ],
  },
];

export const ANALISIS_POR_SLUG: Readonly<Record<string, Analisis>> = Object.fromEntries(
  ANALISIS.map((a) => [a.slug, a]),
);

