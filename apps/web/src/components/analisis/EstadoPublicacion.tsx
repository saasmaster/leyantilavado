import { formatearFechaLarga } from '@leyantilavado/rules-engine';
import { Nota } from '@leyantilavado/ui';
import { ACTUALIZADO_ANALISIS, PUBLICACION } from '@/content/analisis';

/**
 * Aviso de estado de los análisis: ya publicado, y desde cuándo rige cada cosa.
 *
 * Va igual, y arriba, en los tres análisis y en la portada de la sección.
 * «Publicado» no es lo mismo que «ya aplica»: dos de los tres cambios empiezan
 * el 1 de enero de 2027 y el pago digital en gasolineras y casetas espera las
 * reglas de cada sector.
 */
export function EstadoPublicacion({ className = 'mb-10' }: { className?: string }) {
  return (
    <Nota tono="info" titulo="Ya publicado: qué rige y desde cuándo" className={className}>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Ley de Economía Digital: DOF {formatearFechaLarga(PUBLICACION.economiaDigital)}, en vigor desde
          el {formatearFechaLarga(PUBLICACION.economiaDigitalVigor)}. El{' '}
          {formatearFechaLarga(PUBLICACION.acuerdo177)} Hacienda señaló gasolinas, diésel y peajes
          (Acuerdo 177/2026); faltan las reglas de cada sector.
        </li>
        <li>
          Ley de Ingresos 2027 (IVA del 7 % y repatriación): DOF {formatearFechaLarga(PUBLICACION.paquete)},
          en vigor el {formatearFechaLarga(PUBLICACION.paqueteVigor)}.
        </li>
        <li>
          Reforma a la LISR (RESICO): DOF {formatearFechaLarga(PUBLICACION.paquete)}, en vigor el{' '}
          {formatearFechaLarga(PUBLICACION.paqueteVigor)}.
        </li>
      </ul>
      <p className="mt-2">
        Contrastado con los textos publicados el {formatearFechaLarga(ACTUALIZADO_ANALISIS)}. Ninguno
        reforma la Ley Antilavado.
      </p>
    </Nota>
  );
}
