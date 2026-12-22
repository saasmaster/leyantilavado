import Link from 'next/link';
import { formatearFechaLarga } from '@leyantilavado/rules-engine';
import { Nota, TablaEnvoltura } from '@leyantilavado/ui';
import { Seccion } from '@/components/contenido';
import {
  ACTUALIZADO_ANALISIS,
  ENIF,
  PUBLICACION,
  REPATRIACION,
  pesos,
  porcentaje,
} from '@/content/analisis';
import { TABLA, TD, TH } from './estilos';
import { GraficaEnif } from './graficas/GraficaEnif';

/**
 * Ley de Economía Digital (DOF 4-nov-2026) y Acuerdo 177/2026 (DOF 27-nov).
 * Las citas entre comillas son literales del texto publicado.
 */

const TITULARES: readonly { dice: string; texto: React.ReactNode }[] = [
  {
    dice: '«Pagos digitales obligatorios»',
    texto: (
      <>
        Art. 11: los proveedores de bienes o servicios <strong>«podrán»</strong> implementar los medios de
        pago digitales. No hay una obligación general. Quien los implemente debe habilitar la
        infraestructura e informar cuáles acepta (art. 12).
      </>
    ),
  },
  {
    dice: '«Cobro obligatorio con código QR»',
    texto: (
      <>
        Art. 19, fr. IV: Banco de México <strong>«podrá»</strong> emitir, junto con la CNBV, reglas para
        que las entidades que dan el servicio de <strong>terminales punto de venta</strong> permitan
        cobrar con QR. Van dirigidas a quien procesa los pagos, no al comercio.
      </>
    ),
  },
  {
    dice: '«Hacienda podrá limitar el efectivo»',
    texto: (
      <>
        Cierto, pero acotado. Art. 13: sólo en los sectores estratégicos y actividades relevantes que
        Hacienda determine (hoy, dos), donde el pago digital <strong>«podrá ser la única forma de pago»</strong>.
      </>
    ),
  },
  {
    dice: '«CURP digital obligatoria en los bancos»',
    texto: (
      <>
        Arts. 5 y 6: se acepta como mecanismo de confianza para contratar servicios financieros, y la
        persona usa, <strong>«a su elección»</strong>, la CURP Digital o cualquier otra identificación
        oficial.
      </>
    ),
  },
];

export function CuerpoEconomiaDigital() {
  return (
    <>
      <Seccion
        id="titulares"
        titulo="Titulares contra texto"
        descripcion="Lo que se ha leído de la ley, frente a lo que dice su articulado."
      >
        <TablaEnvoltura etiqueta="Lo que se ha leído frente a lo que dice la ley">
          <table className={`${TABLA} min-w-[38rem]`}>
            <caption className="sr-only">Afirmaciones de prensa y el artículo de la ley que las respalda o no</caption>
            <thead>
              <tr>
                <th scope="col" className={`${TH} w-[34%]`}>Lo que se lee</th>
                <th scope="col" className={TH}>Lo que dice la ley</th>
              </tr>
            </thead>
            <tbody>
              {TITULARES.map((t) => (
                <tr key={t.dice}>
                  <td className={`${TD} font-medium text-[var(--color-tinta)]`}>{t.dice}</td>
                  <td className={TD}>{t.texto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TablaEnvoltura>
      </Seccion>

      <Seccion id="articulo-13" titulo="El artículo 13 y los dos sectores">
        <div className="prosa">
          <p>
            Todo lo que la ley puede hacer con el efectivo pasa por aquí. Hacienda{' '}
            <strong>determina los sectores estratégicos y actividades relevantes</strong> en los que la
            aceptación de pagos digitales «podrá ser la única forma de pago» (art. 13), y las autoridades
            de cada sector emiten las reglas y pueden fijar una{' '}
            <strong>transición gradual</strong> del efectivo a lo digital (art. 14 y cuarto transitorio).
          </p>
          <p>
            El {formatearFechaLarga(PUBLICACION.acuerdo177)} se publicó el{' '}
            <strong>Acuerdo 177/2026</strong>, en vigor ese mismo día, con dos determinaciones:
          </p>
          <ul>
            <li>
              <strong>Hidrocarburos:</strong> expendio al público de gasolinas y diésel.
            </li>
            <li>
              <strong>Infraestructura, Comunicaciones y Transportes:</strong> cobro de peajes.
            </li>
          </ul>
          <p>
            <strong>Esto no quita todavía el efectivo en gasolineras ni casetas.</strong> El propio
            acuerdo remite las condiciones, los mecanismos y los plazos a disposiciones generales que las
            autoridades de cada sector deben emitir dentro de los quince días hábiles siguientes a su
            publicación, plazo que corrió hasta el 18 de diciembre. El 28 de noviembre la SHCP y la
            Agencia de Transformación Digital aclararon que el efectivo{' '}
            <strong>no se elimina el 18 de diciembre</strong>: habrá planes graduales a lo largo de 2027.
            Al {formatearFechaLarga(ACTUALIZADO_ANALISIS)} no localizamos las disposiciones de sector
            publicadas. Hacienda puede, además, ampliar la lista (tercero transitorio de la ley).
          </p>
          <p>
            Hay una válvula: si una contingencia impide recibir pagos digitales, se permite el pago en
            efectivo o con cheque (art. 15), aunque una contingencia no puede justificar el
            incumplimiento de forma permanente o recurrente (art. 16).
          </p>
        </div>
      </Seccion>

      <Seccion id="no-trae" titulo="Lo que la ley no trae">
        <div className="prosa">
          <ul>
            <li>Una prohibición general del efectivo.</li>
            <li>Un monto a partir del cual no se pueda pagar en efectivo.</li>
            <li>Un régimen de sanciones propio: el articulado no establece multas.</li>
            <li>Ninguna referencia a la Ley Antilavado ni al lavado de dinero.</li>
          </ul>
          <p>
            Y deja explícito que no desplaza a las demás: lo que dispone «no excluye la observancia y
            aplicación de las respectivas leyes especiales» (art. 3).
          </p>
        </div>
      </Seccion>

      <Seccion id="antilavado" titulo="Qué no cambia de la Ley Antilavado">
        <div className="prosa">
          <p>
            El <Link href="/limites-efectivo">artículo 32 de la LFPIORPI</Link> ya prohíbe liquidar en
            efectivo ciertas operaciones por encima de un monto —inmuebles, vehículos, joyería, relojes y
            obras de arte, entre otras—, medido en UMA y con el IVA incluido. La Ley de Economía Digital
            no lo reforma ni lo menciona. El Acuerdo 177/2026 tampoco.
          </p>
          <p>
            Las dos reglas conviven: el artículo 32 sigue fijando su límite, y en un sector señalado el
            pago digital podrá ser la única vía, según lo dispongan sus reglas, incluso por debajo de él.
            En la práctica, te obliga la más estricta de las dos.
          </p>
          <p>
            Y hay algo que no depende de cómo te paguen: <strong>identificar al cliente y presentar aviso</strong>{' '}
            según los <Link href="/umbrales">umbrales del artículo 17</Link>. Una operación pagada por
            transferencia se identifica y se avisa exactamente igual que una pagada en efectivo. Lo
            único que cambia es que el efectivo, además, tiene un techo.
          </p>
        </div>
        <Nota tono="info" titulo="Para comprobar una operación concreta" className="mt-5">
          <p>
            El <Link href="/herramientas/limites-efectivo">verificador de efectivo</Link> dice si un pago
            rebasa el límite del artículo 32 con la UMA de su fecha, y cuánto tendría que ir por otro
            medio.
          </p>
        </Nota>
      </Seccion>

      <Seccion
        id="repatriacion"
        titulo="Otra pieza del paquete: repatriar al 7.5 %"
        descripcion="Ley de Ingresos 2027, transitorio vigésimo tercero."
      >
        <div className="prosa">
          <p>
            La Ley de Ingresos permite que quien tenga recursos de procedencia lícita mantenidos en el
            extranjero hasta el {formatearFechaLarga(REPATRIACION.mantenidosHasta)} los traiga pagando
            ISR al <strong>{porcentaje(REPATRIACION.tasa)}</strong>, sin deducciones, con estas
            condiciones:
          </p>
          <ul>
            <li>Que regresen a más tardar el {formatearFechaLarga(REPATRIACION.retornarHasta)}.</li>
            <li>
              Que se inviertan en México y permanezcan invertidos al menos{' '}
              {REPATRIACION.aniosInvertidos} años.
            </li>
            <li>Que el impuesto se pague dentro de los {REPATRIACION.diasParaPagar} días naturales siguientes al retorno.</li>
            <li>
              Que el dinero entre por instituciones de crédito o casas de bolsa del país, reguladas por
              la CNBV.
            </li>
          </ul>
          <p>Y en materia de lavado, el texto publicado es expreso:</p>
          <ul>
            <li>
              Los bancos y casas de bolsa deben aplicar <strong>de manera estricta</strong> sus medidas de
              prevención a los clientes que se acojan al beneficio.
            </li>
            <li>
              No aplica a recursos de actividades ilícitas, y quien lo use debe{' '}
              <strong>acreditar el origen lícito</strong> cuando la autoridad fiscal lo requiera.
            </li>
            <li>
              No aplica a recursos provenientes de jurisdicciones en las listas de alto riesgo o de mayor
              monitoreo del GAFI.
            </li>
            <li>
              Pagar el {porcentaje(REPATRIACION.tasa)} no es un reconocimiento de la autoridad sobre el
              origen lícito del dinero.
            </li>
          </ul>
          <p>Hay además exclusiones por situación fiscal o penal: conviene leer la fracción V completa.</p>
        </div>
      </Seccion>

      <Seccion id="cifras" titulo="Las cifras detrás">
        <div className="prosa">
          <p>
            La exposición de motivos de la iniciativa se apoya en la Encuesta Nacional de Inclusión Financiera 2024. Entre{' '}
            {ENIF.periodo}, el efectivo como medio de pago más frecuente en compras de{' '}
            {pesos(ENIF.montoCompra)} o menos bajó de{' '}
            <strong>{porcentaje(ENIF.efectivoFrecuente.antes)}</strong> a{' '}
            <strong>{porcentaje(ENIF.efectivoFrecuente.despues)}</strong>, y las transferencias y apps
            pasaron de {porcentaje(ENIF.transferenciasYApps.antes)} a{' '}
            {porcentaje(ENIF.transferenciasYApps.despues)}.
          </p>
          <p>
            La iniciativa lo resume en una línea: la brecha no está en la infraestructura, sino en
            la adopción. Casi todos tienen ya una tarjeta o un teléfono con el que pagar; lo que no ha
            cambiado es la costumbre.
          </p>
        </div>
        <GraficaEnif />
      </Seccion>
    </>
  );
}
