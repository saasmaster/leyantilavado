import type { EntradaActualizacion } from './tipos';

/**
 * Bitácora de cambios normativos.
 *
 * Cada entrada registra un hecho con fecha de publicación oficial, qué cambia
 * en la práctica y qué páginas del sitio se movieron por ese cambio. Es lo que
 * permite decirle a alguien "esto lo sabíamos desde tal día" en lugar de
 * publicar una nota sin fecha.
 *
 * Se ordena por fecha del hecho normativo, no por fecha de redacción.
 */
const ENTRADAS: readonly EntradaActualizacion[] = [
  {
    id: 'gafi-evaluacion-mutua-mexico',
    fecha: '2026-12-17',
    tipo: 'criterio',
    titulo: 'Se publica la Evaluación Mutua de México: la supervisión de actividades vulnerables sale con efectividad baja',
    resumen:
      'El GAFI y el GAFILAT publicaron el informe de México el 17 de diciembre de 2026. No cambia ningún artículo de la Ley Antilavado, pero apunta a dónde se endurecerá la supervisión.',
    impacto: [
      'La página del GAFI muestra efectividad baja en cuatro de los once resultados inmediatos, entre ellos la supervisión y las medidas preventivas de las actividades vulnerables (RI.4) y la transparencia del beneficiario controlador (RI.5).',
      'El informe reporta seguimiento intensificado (lo recogen despachos y la prensa; confirmarlo en el texto del informe). Es una lectura de terceros, no un cambio de obligaciones.',
      'Ningún umbral, plazo ni obligación de la LFPIORPI cambia con el informe.',
    ],
    fuenteId: 'gafi-mer-mexico-2026',
    paginasAfectadas: [{ etiqueta: 'Glosario: evaluación mutua', href: '/glosario' }],
  },
  {
    id: 'efectivo-gradual-2027',
    fecha: '2026-11-28',
    tipo: 'criterio',
    titulo: 'Hacienda aclara: el efectivo no se elimina el 18 de diciembre en gasolineras ni casetas',
    resumen:
      'La SHCP y la Agencia de Transformación Digital precisaron que el 18 de diciembre vencía el plazo para emitir reglas, no la fecha en que el efectivo deja de aceptarse.',
    impacto: [
      'Habrá planes graduales para ambos sectores, y el proceso ocurrirá a lo largo de 2027, empezando por el despliegue de capacidades tecnológicas.',
      'Al 21 de diciembre de 2026 no localizamos las disposiciones de sector publicadas.',
      'Los límites de efectivo del artículo 32 de la Ley Antilavado no cambian.',
    ],
    fuenteId: 'shcp-nota-pago-digital-2026',
    paginasAfectadas: [{ etiqueta: 'Ley de Economía Digital', href: '/analisis/ley-economia-digital-efectivo' }],
  },
  {
    id: 'acuerdo-115-en-vigor',
    fecha: '2026-11-30',
    tipo: 'reglas',
    titulo: 'El Acuerdo 115/2026 ya está en vigor',
    resumen:
      'Desde el 30 de noviembre de 2026 rigen las Reglas de Carácter General modificadas por el Acuerdo 115/2026. No todo se exige el mismo día: los plazos escalonados siguen corriendo.',
    impacto: [
      'Metodología de riesgos, manual, clasificación de clientes, expedientes, beneficiario controlador y selección de personal: a más tardar el 1 de marzo de 2027.',
      'Mecanismos automatizados y avisos de 24 horas con los formatos nuevos: 1 de junio de 2027.',
      'Primer periodo anual de capacitación: todo 2027. Primer periodo de auditoría: 2028.',
      'No encontramos prórroga ni resolución nueva de la UIF que mueva estas fechas (revisado el 4 de diciembre de 2026).',
    ],
    fuenteId: 'dof-acuerdo-115-2026',
    paginasAfectadas: [
      { etiqueta: 'Acuerdo 115/2026', href: '/acuerdo-115-2026' },
      { etiqueta: 'Qué es exigible y desde cuándo', href: '/exigibilidad' },
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Plan del Acuerdo 115/2026', href: '/herramientas/plan-30-noviembre' },
    ],
  },
  {
    id: 'acuerdo-177-sectores-pago-digital',
    fecha: '2026-11-27',
    tipo: 'sitio',
    titulo: 'Gasolineras y casetas: Hacienda señala dónde el pago digital podrá ser la única forma de pago',
    resumen:
      'El Acuerdo 177/2026 de la SHCP determina dos actividades bajo la Ley de Economía Digital: la venta al público de gasolinas y diésel y el cobro de peajes. El efectivo no desaparece todavía.',
    impacto: [
      'Las autoridades de cada sector tienen quince días hábiles desde el 27 de noviembre para publicar las reglas, con mecanismos y plazos de transición.',
      'El acuerdo no modifica la Ley Antilavado: los límites de efectivo del artículo 32 y las obligaciones de identificar y avisar siguen igual.',
    ],
    fuenteId: 'dof-acuerdo-177-2026',
    paginasAfectadas: [{ etiqueta: 'Ley de Economía Digital', href: '/analisis/ley-economia-digital-efectivo' }],
  },
  {
    id: 'paquete-economico-2027-publicado',
    fecha: '2026-11-13',
    tipo: 'sitio',
    titulo: 'Publicados la Ley de Ingresos 2027 y los cambios al RESICO: la Ley Antilavado no se toca',
    resumen:
      'El DOF publicó la Ley de Ingresos 2027 y la reforma a la Ley del Impuesto sobre la Renta. Rigen desde el 1 de enero de 2027.',
    impacto: [
      'RESICO: el límite sube a 5 millones de pesos para personas físicas y 50 para morales, que además pasan a un régimen opcional.',
      'IVA opcional del 7 % sin acreditamiento para quien tribute en RESICO, con aviso al SAT.',
      'Repatriación de capitales al 7.5 %: el texto exige a bancos y casas de bolsa aplicar de manera estricta sus medidas antilavado y deja fuera las jurisdicciones en listas del GAFI.',
      'Ningún umbral ni obligación de la LFPIORPI cambia.',
    ],
    fuenteId: 'dof-lif-2027',
    paginasAfectadas: [
      { etiqueta: 'RESICO 2027', href: '/analisis/resico-2027-paquete-economico' },
      { etiqueta: 'IVA del 7 % para RESICO', href: '/analisis/iva-7-por-ciento-resico' },
      { etiqueta: 'Repatriación', href: '/analisis/ley-economia-digital-efectivo' },
    ],
  },
  {
    id: 'ley-economia-digital-publicada',
    fecha: '2026-11-04',
    tipo: 'sitio',
    titulo: 'Publicada la Ley de Economía Digital para Pagos Digitales y Electrónicos',
    resumen:
      'En vigor desde el 5 de noviembre de 2026. No prohíbe el efectivo ni fija montos; faculta a Hacienda para señalar sectores donde el pago digital pueda ser la única forma de pago.',
    impacto: [
      'No reforma ni menciona la Ley Antilavado, y deja a salvo las leyes especiales (art. 3).',
      'Corrección nuestra: nuestro análisis decía que Banco de México y la CNBV «emitirán» reglas de cobro con QR. El texto publicado dice que Banco de México «podrá» emitirlas.',
    ],
    fuenteId: 'dof-ley-economia-digital-2026',
    paginasAfectadas: [{ etiqueta: 'Ley de Economía Digital', href: '/analisis/ley-economia-digital-efectivo' }],
  },
  {
    id: 'paquete-economico-2027-votado',
    fecha: '2026-10-27',
    tipo: 'sitio',
    titulo: 'El Congreso votó el Paquete Económico 2027: sigue sin tocar la Ley Antilavado',
    resumen:
      'Entre el 6 y el 27 de octubre de 2026 el Congreso votó la Ley de Economía Digital, la Ley de Ingresos 2027 y la reforma a la LISR. Ninguna reforma la LFPIORPI, y al 31 de octubre ningún decreto estaba en el DOF, así que rige la ley actual.',
    impacto: [
      'Ley de Economía Digital: Diputados el 6 de octubre y Senado el 20; pasó al Ejecutivo. Mantiene la facultad de Hacienda de fijar sectores donde el pago digital sea la única vía (según la prensa; el texto final no está publicado). Los límites de efectivo del artículo 32 no cambian.',
      'Ley de Ingresos 2027: el Senado la aprobó el 27 de octubre sin cambios y pasó al Ejecutivo. Ahí está la opción del IVA del 7 % para RESICO.',
      'Reforma a la LISR: Diputados la aprobó el 14 de octubre con el límite del RESICO en 5 y 50 millones; el Senado la aprobó el 27 con un cambio para la industria automotriz y las gasolineras, ajeno al RESICO, y volvió a Diputados.',
      'Las fechas y los votos son los de la prensa. Los análisis siguen leyendo el texto de la iniciativa y se contrastarán con el decreto cuando se publique en el DOF.',
      'Ninguna cifra del sitio cambia.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Todos los análisis', href: '/analisis' },
      { etiqueta: 'RESICO 2027', href: '/analisis/resico-2027-paquete-economico' },
      { etiqueta: 'IVA del 7 % para RESICO', href: '/analisis/iva-7-por-ciento-resico' },
      { etiqueta: 'Ley de Economía Digital', href: '/analisis/ley-economia-digital-efectivo' },
    ],
  },
  {
    id: 'certificacion-uif-2027',
    fecha: '2026-10-02',
    tipo: 'sitio',
    titulo: 'La UIF aplaza la certificación a 2027',
    resumen:
      'El Comunicado No. 80 de la SHCP informa que, por la actualización del marco normativo, en 2026 no habrá proceso de certificación en materia de prevención de operaciones con recursos de procedencia ilícita. La convocatoria será para 2027.',
    impacto: [
      'Durante 2026 no hay convocatoria ni examen de certificación.',
      'La convocatoria, las bases, los requisitos, las etapas y los plazos se publicarán en los canales de la UIF y en el DOF, con un periodo suficiente para conocer el temario y los materiales. Todavía no hay convocatoria.',
      'Este sitio no certifica a nadie: la certificación es un trámite de la autoridad.',
    ],
    fuenteId: 'shcp-comunicado-80-2026',
    paginasAfectadas: [{ etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' }],
  },
  {
    id: 'resoluciones-formatos-2026',
    fecha: '2026-09-24',
    tipo: 'reglas',
    titulo: 'La UIF publica los formatos nuevos: el aviso de 24 horas ya tiene fecha',
    resumen:
      'El 24 de septiembre de 2026 se publicaron en el Diario Oficial de la Federación dos resoluciones de la Unidad de Inteligencia Financiera: la que reforma los formatos oficiales de Avisos e Informes y la que reforma el formato de alta y registro. Eran la pieza que faltaba para ponerle fecha al aviso de veinticuatro horas, que este sitio mantenía como pendiente sin fecha. La fecha es el 1 de junio de 2027.',
    impacto: [
      'Aviso de 24 horas: se presenta a partir del 1 de junio de 2027. El quinto transitorio de la Resolución dice que, para efectos del Acuerdo 115/2026, ésta entra en vigor el 1 de diciembre de 2026, y que desde el 1 de junio de 2027 los avisos de los artículos 26 Bis, 26 Bis 1, 26 Bis 2 y 27 de las Reglas se presentan con los formatos nuevos.',
      'Formatos nuevos para todos: desde el 1 de junio de 2027 los avisos e informes —incluido el informe en ceros, con su propio Anexo 14— se envían con los formatos nuevos, aunque la operación o el periodo sean anteriores. Hasta ese día siguen rigiendo los actuales.',
      'Avisos modificatorios: los de avisos enviados con el formato anterior pueden seguir usándolo hasta el 30 de junio de 2027. El 1 de julio de 2027 los formatos anteriores dejan de estar disponibles.',
      'Alta y registro: el formato reformado entra en vigor el 1 de febrero de 2027. Quien ya estaba dado de alta como agencia aduanal, como quien despacha mercancías sin agente, o actuando por medio de un fideicomiso u otra figura jurídica, debe darse de baja y de alta de nuevo identificando el carácter con el que actúa.',
      'Personas facilitadoras: tienen formato propio de avisos (Anexo 12-C) y su alta corre desde el 1 de junio de 2027. El portal del SAT abrió una sección para ellas, y su guía fija el aviso de inmuebles en 8 000 UMA, la misma cifra que este sitio ya publicaba por remisión al apartado A. La guía y el formato sólo contemplan inmuebles; la ley remite al apartado A completo. Mostramos las dos lecturas.',
      'Ningún umbral cambia. La tabla de umbrales del SAT se comparó byte a byte contra su versión anterior: lo único nuevo en esa página es la entrada de menú «Facilitadores».',
      'Una corrección nuestra: la guía del aviso decía que el portal no publicaba el esquema XSD ni ejemplos de XML. Era falso —cada página de actividad los enlaza— y ya está corregido. Lo que hoy no se puede descargar son los esquemas del formato nuevo: el portal los enlaza, pero al 4 de octubre de 2026 responden «no encontrado».',
    ],
    fuenteId: 'dof-resolucion-formatos-avisos-2026',
    paginasAfectadas: [
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Qué es exigible y desde cuándo', href: '/exigibilidad' },
      { etiqueta: 'Aviso de 24 horas', href: '/obligaciones/operaciones-inusuales' },
      { etiqueta: 'Cómo presentar un aviso', href: '/guia-aviso' },
      { etiqueta: 'Personas facilitadoras', href: '/actividades-vulnerables/personas-facilitadoras' },
      { etiqueta: 'Acuerdo 115/2026', href: '/acuerdo-115-2026' },
    ],
  },
  {
    id: 'paquete-economico-2027',
    fecha: '2026-09-08',
    tipo: 'sitio',
    titulo: 'Paquete Económico 2027: ninguna iniciativa reforma la Ley Antilavado',
    resumen:
      'El 8 de septiembre de 2026 se presentaron al Congreso las iniciativas del Paquete Económico 2027. Se revisaron las catorce: ninguna reforma la LFPIORPI, sus umbrales ni sus límites de efectivo. La más cercana, la Ley de Economía Digital, promueve los pagos electrónicos sin tocar la Ley Antilavado.',
    impacto: [
      'Ninguna cifra del sitio cambia. Los umbrales del artículo 17 y los límites de efectivo del artículo 32 siguen siendo los mismos.',
      'La Ley de Economía Digital faculta a Hacienda para determinar sectores en los que el pago digital podría ser la única forma de pago. No nombra ninguno, no fija montos y declara que no excluye las leyes especiales. Si se aprueba y Hacienda designa sectores, convivirían con el artículo 32.',
      'También se propone un estímulo para repatriar recursos de procedencia lícita al 7.5 %, que deben entrar por instituciones financieras reguladas. No modifica las obligaciones de prevención de lavado de esas instituciones.',
      'Son iniciativas: el Congreso tiene hasta el 20 de octubre (Diputados) y el 31 de octubre (Senado) para la Ley de Ingresos.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Análisis: Ley de Economía Digital', href: '/analisis/ley-economia-digital-efectivo' },
      { etiqueta: 'Límites de efectivo', href: '/limites-efectivo' },
      { etiqueta: 'Todos los análisis', href: '/analisis' },
    ],
  },
  {
    id: 'revision-2026-09-05',
    fecha: '2026-09-05',
    tipo: 'sitio',
    titulo: 'Revisión de fuentes: sin cambios, y tres meses para el 30 de noviembre',
    resumen:
      'Pasada sobre las fuentes oficiales: no hay instrumento nuevo desde el Acuerdo 115/2026 y ninguna cifra publicada cambia. Queda menos de un trimestre para que ese Acuerdo entre en vigor, así que esta entrada aprovecha para separar lo que de verdad es exigible ese día de lo que no lo será hasta 2027 o 2028.',
    impacto: [
      'El 30 de noviembre de 2026 entra en vigor el Acuerdo, pero no vence ese día todo lo que contiene. Es la confusión más común: el Acuerdo adiciona once capítulos con plazos escalonados, y sus propios transitorios reparten las obligaciones entre 2027 y 2029.',
      'Lo que corre desde el 30 de noviembre es el marco: el manual de cumplimiento y el enfoque basado en riesgos quedan sujetos a las nuevas reglas. La metodología de riesgos alimentada con datos del año anterior, la clasificación de clientes, los expedientes y el beneficiario controlador tienen fecha propia, el 1 de marzo de 2027. Los mecanismos automatizados, el 1 de junio de 2027. La primera auditoría anual cubre el ejercicio 2028 y su dictamen se entrega en marzo de 2029.',
      'El aviso de veinticuatro horas sigue SIN fecha, y no por falta de dato nuestro: su exigibilidad corre a partir de seis meses después de que la UIF publique la Resolución con los formatos oficiales, y esa Resolución no aparece publicada. Publicar una fecha aquí sería inventarla, así que aparece como pendiente en el calendario.',
      'Dos fechas del calendario están calculadas a partir de plazos en meses y no de una fecha publicada —la actualización de proveedores de activos virtuales y las notificaciones electrónicas—. Salen marcadas como no confirmadas en la página, y conviene contrastarlas contra el transitorio antes de usarlas como límite operativo.',
      'Ninguna cifra del sitio cambia con esta revisión. Los ocho documentos del portal del SAT se contrastaron contra la huella criptográfica que guardamos el 1 de septiembre y los ocho son idénticos: no es que sigan publicados, es que siguen diciendo lo mismo.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Qué es exigible y desde cuándo', href: '/exigibilidad' },
      { etiqueta: 'Acuerdo 115/2026', href: '/acuerdo-115-2026' },
    ],
  },
  {
    id: 'uma-historica-verificada',
    fecha: '2026-09-01',
    tipo: 'sitio',
    titulo: 'La serie histórica de la UMA queda contrastada contra el INEGI',
    resumen:
      'Los valores de la UMA de 2016 a 2025 se publicaban con un aviso de que estaban pendientes de contraste directo. Se compararon uno a uno con la tabla oficial del INEGI: los once coinciden dígito a dígito. El aviso se retira porque la comprobación se hizo.',
    impacto: [
      'Ninguna cifra cambia. Lo que cambia es lo que la página declara sobre ellas: diez filas dejan de mostrar «pendiente de contraste oficial» y pasan a «contrastado contra la publicación oficial».',
      'Importa porque la calculadora de UMA convierte a pesos con estos valores: una operación de 2019 se mide con 84.49 pesos diarios, no con la UMA de hoy. Hasta ahora ese cálculo se ofrecía con una advertencia sobre su propio insumo.',
      'La fecha de modificación del corpus sube al 1 de septiembre y sólo la declara el conjunto de la UMA, así que únicamente las páginas que la muestran se anuncian como modificadas.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Umbrales', href: '/umbrales' },
      { etiqueta: 'Calculadora de UMA', href: '/herramientas/calculadora-uma' },
    ],
  },
  {
    id: 'revision-2026-09-01',
    fecha: '2026-09-01',
    tipo: 'sitio',
    titulo: 'Revisión de fuentes: sin cambios normativos',
    resumen:
      'Pasada sobre las fuentes oficiales. No hay instrumento nuevo desde el Acuerdo 115/2026 (DOF 7 de agosto de 2026) y ninguna cifra publicada cambia. El marco sigue siendo la Ley reformada en julio de 2025, el Reglamento de marzo de 2026 y ese Acuerdo, que entra en vigor el 30 de noviembre.',
    impacto: [
      'La ficha de reformas de la Cámara de Diputados sigue dando el 16 de julio de 2025 como última reforma de la Ley. No hay decreto posterior, así que el texto sobre el que descansa todo el sitio no se ha movido.',
      'Se compararon los umbrales del sitio contra la tabla oficial del SAT, conjunto completo contra conjunto completo: coinciden exactamente, ninguno de más ni de menos. El valor de la UMA 2026 que publica el SAT —117.31 pesos diarios— es el que usan las herramientas.',
      'La Resolución de formatos de la Unidad de Inteligencia Financiera sigue sin publicarse. Es la única pieza capaz de convertir el aviso de veinticuatro horas en un plazo con fecha, así que ese aviso sigue declarado como pendiente sin fecha cierta, que es lo único que se puede afirmar hoy.',
      'También se volvieron a comprobar la Ley Federal de Procedimiento Administrativo y la de Procedimiento Contencioso Administrativo, de donde salen los plazos para responder un requerimiento. Las dos siguen en su última reforma conocida.',
      'La versión del corpus legal no se mueve, porque numera el último cambio de dato y no la fecha de la revisión.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Umbrales', href: '/umbrales' },
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Qué hacer ante un requerimiento', href: '/requerimiento-sat' },
    ],
  },
  {
    id: 'corpus-32-viii-y-xii-d',
    fecha: '2026-08-24',
    tipo: 'sitio',
    titulo: 'Se resuelven dos supuestos que estaban publicados sin cifra',
    resumen:
      'Dos reglas que se publicaban declarando que no había respuesta pasan a tenerla, contrastadas contra el texto vigente de la ley (DOF 16-07-2025). Cambia lo que devuelven las herramientas en esos dos supuestos.',
    impacto: [
      'Artículo 32, fracción VIII (consignación de pago): antes se mostraban las dos lecturas oficiales sin elegir una y la herramienta no calculaba resultado. Ahora se aplica la más estricta —3,210 UMA— y se sigue informando la diferencia en cada resultado. El motivo es que el artículo 32 es una prohibición: quedarse por debajo del límite menor cumple con cualquiera de las dos lecturas, y rebasarlo es infracción bajo una de ellas.',
      'Artículo 17, fracción XII, Apartado D (personas facilitadoras): antes se publicaba sin umbral. El apartado remite expresamente a los supuestos del Apartado A «en los términos que se señalan», así que ahora toma los umbrales de notarios, citando esa remisión. La tabla del SAT todavía no desglosa este apartado.',
      'El Apartado C sigue SIN umbral publicado, y así se declara: la ley enuncia al sujeto obligado sin fijar monto. No se le asigna la cifra de otro apartado.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Límites de efectivo', href: '/limites-efectivo' },
      { etiqueta: 'Umbrales', href: '/umbrales' },
      { etiqueta: 'Actividades vulnerables', href: '/actividades-vulnerables' },
    ],
  },
  {
    id: 'revision-2026-08-23',
    fecha: '2026-08-23',
    tipo: 'sitio',
    titulo: 'Revisión de fuentes: sin cambios normativos',
    resumen:
      'Se contrastaron las fuentes oficiales y no hay instrumento nuevo desde el Acuerdo 115/2026 (DOF 7 de agosto de 2026). El marco sigue siendo la Ley reformada en julio de 2025, el Reglamento de marzo de 2026 y ese Acuerdo, que entra en vigor el 30 de noviembre.',
    impacto: [
      'Ninguna cifra del sitio cambia. Los umbrales, los límites de efectivo y las multas siguen siendo los mismos.',
      'Se publica esta entrada porque una revisión que no encuentra cambios también es información: dice hasta qué día se comprobó, que es lo que permite confiar en la fecha de revisión de cada página.',
      'La versión del corpus legal no se mueve, porque numera el último cambio de dato y no la fecha de la revisión.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Umbrales', href: '/umbrales' },
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Qué cambió para tu actividad', href: '/que-cambio' },
    ],
  },
  {
    id: 'acuerdo-115-2026',
    fecha: '2026-08-07',
    tipo: 'reglas',
    titulo: 'Se publica el Acuerdo 115/2026 que modifica las Reglas de Carácter General',
    resumen:
      'La Secretaría de Hacienda publicó el acuerdo que reforma, adiciona y deroga disposiciones de las Reglas de Carácter General de la LFPIORPI vigentes desde 2013. Adiciona once capítulos nuevos y tres anexos, y entra en vigor de forma escalonada a partir del 30 de noviembre de 2026.',
    impacto: [
      'Aparecen las obligaciones de gobierno del riesgo con desarrollo operativo: metodología de riesgos, clasificación de clientes, perfil transaccional, beneficiario controlador, manual, capacitación, mecanismos automatizados y auditoría.',
      'El acuerdo no crea ni modifica umbrales del art. 17: precisa cómo se aplican los existentes y cuándo se entiende realizado el acto u operación para efectos del plazo.',
      'El aviso de veinticuatro horas queda diferido hasta seis meses después de que se publiquen los formatos oficiales que lo identifiquen.',
    ],
    fuenteId: 'dof-acuerdo-115-2026',
    paginasAfectadas: [
      { etiqueta: 'Acuerdo 115/2026', href: '/acuerdo-115-2026' },
      { etiqueta: 'Calendario de cumplimiento', href: '/calendario-cumplimiento' },
      { etiqueta: 'Obligaciones', href: '/obligaciones' },
    ],
  },
  {
    id: 'reglamento-2026',
    fecha: '2026-03-27',
    tipo: 'reglamento',
    titulo: 'Reforma al Reglamento de la LFPIORPI, en vigor al día siguiente',
    resumen:
      'Decreto que reforma, adiciona y deroga disposiciones del reglamento. Entró en vigor el 28 de marzo de 2026. No toca los umbrales del art. 17, pero mueve reglas operativas de peso.',
    impacto: [
      'La conservación de información se amplía a diez años y se confirma para copias de avisos, informes y acuses.',
      'Se aclara que el aviso de veinticuatro horas procede aunque el acto u operación no se haya celebrado, con sólo los datos de quien intentó operar.',
      'La acumulación se precisa: periodo de hasta seis meses y aviso al momento de la operación con la que se alcanza el umbral, sin agotar el periodo.',
      'Se incorpora el procedimiento del reconocimiento expreso para acceder a los beneficios de autocorrección.',
      'Se fijan plazos cortos para atender requerimientos y para que la autoridad sancione su desatención.',
    ],
    fuenteId: 'dof-reglamento-2026',
    paginasAfectadas: [
      { etiqueta: 'Qué cambió con la reforma', href: '/reforma-ley-antilavado-2026' },
      { etiqueta: 'Multas y autocorrección', href: '/multas' },
      { etiqueta: 'Conservación por diez años', href: '/obligaciones/conservacion-diez-anios' },
    ],
  },
  {
    id: 'uma-2026',
    fecha: '2026-02-01',
    tipo: 'uma',
    titulo: 'Entra en vigor el valor de la UMA para 2026',
    resumen:
      'El nuevo valor diario de la UMA entró en vigor el 1 de febrero de 2026 y con él se recalculan todos los umbrales, límites de efectivo y multas expresados en veces la UMA.',
    impacto: [
      'Las operaciones de enero de 2026 se siguen midiendo con la UMA del año anterior: la nueva no aplica retroactivamente.',
      'Las tablas de umbrales publicadas antes del 1 de febrero quedaron desactualizadas.',
    ],
    fuenteId: 'inegi-uma',
    paginasAfectadas: [
      { etiqueta: 'Tabla de umbrales', href: '/umbrales' },
      { etiqueta: 'Límites de efectivo', href: '/limites-efectivo' },
      { etiqueta: 'Multas', href: '/multas' },
    ],
  },
  {
    id: 'ley-2025',
    fecha: '2025-07-16',
    tipo: 'ley',
    titulo: 'Reforma a la LFPIORPI: nuevas fracciones, nuevos umbrales y nuevas obligaciones',
    resumen:
      'Decreto que reforma la ley, publicado en el Diario Oficial el 16 de julio de 2025 y en vigor desde el 17. Es el único de los tres instrumentos con jerarquía para modificar el art. 17, y lo hizo.',
    impacto: [
      'Se adiciona la fracción V Bis de desarrollo inmobiliario y el apartado XII-D de personas facilitadoras.',
      'Baja el umbral de aviso de los notarios en inmuebles y en fideicomisos, y la constitución de personas morales pasa a generar aviso siempre.',
      'Se adicionan al art. 18 las obligaciones de enfoque basado en riesgos, manual, capacitación y selección de personal, mecanismos automatizados y auditoría anual.',
      'El art. 32 incorpora los metales preciosos como medio de pago prohibido y adiciona el supuesto de consignación de pago.',
      'Los montos de la ley pasan a expresarse en veces el valor diario de la UMA.',
    ],
    fuenteId: 'lfpiorpi-vigente',
    paginasAfectadas: [
      { etiqueta: 'Qué cambió con la reforma', href: '/reforma-ley-antilavado-2026' },
      { etiqueta: 'Actividades vulnerables', href: '/actividades-vulnerables' },
      { etiqueta: 'Límites de efectivo', href: '/limites-efectivo' },
    ],
  },
  {
    id: 'sitio-lanzamiento-contenido',
    fecha: '2026-08-11',
    tipo: 'sitio',
    titulo: 'Primera pasada editorial completa del sitio',
    resumen:
      'Se publican las páginas de actividades vulnerables, umbrales, obligaciones, límites de efectivo, multas, glosario, calendario y las dos páginas de la reforma, todas alimentadas por el motor de reglas.',
    impacto: [
      'Todas las cifras legales del sitio se leen del motor: cambiar un umbral es cambiar un dato, no editar páginas.',
      'Los apartados C y D de la fracción XII se publican sin cifras, indicando expresamente que la autoridad no ha publicado umbrales para ellos.',
      'La fracción VIII del art. 32 se publica mostrando las dos versiones oficiales que no coinciden, sin elegir una.',
    ],
    paginasAfectadas: [
      { etiqueta: 'Actividades vulnerables', href: '/actividades-vulnerables' },
      { etiqueta: 'Umbrales', href: '/umbrales' },
      { etiqueta: 'Glosario', href: '/glosario' },
    ],
  },
];

export const ACTUALIZACIONES: readonly EntradaActualizacion[] = [...ENTRADAS].sort((a, b) =>
  b.fecha.localeCompare(a.fecha),
);

export const ETIQUETA_TIPO_ACTUALIZACION: Record<EntradaActualizacion['tipo'], string> = {
  ley: 'Ley',
  reglamento: 'Reglamento',
  reglas: 'Reglas de carácter general',
  uma: 'Valor de la UMA',
  criterio: 'Criterio de autoridad',
  sitio: 'Cambio editorial del sitio',
};
