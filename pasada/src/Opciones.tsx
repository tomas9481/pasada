import { primeraMayuscula } from './nombres'

// Grupo de botones donde se elige UNA opción de una lista.
// T es "el tipo de las opciones": Estilo, number, TipoDeTrabajo, etc.
type Props<T> = {
  opciones: T[]            // la lista de botones a dibujar
  elegida: T               // la opción elegida ahora (el estado)
  alElegir: (valor: T) => void  // qué hacer al tocar un botón (el setX)
  sufijo?: string          // texto opcional detrás de cada opción, ej: " m"
  titulo?: string          // lo que se lee arriba del grupo, ej: "Estilo"
  clase?: string           // para darle una forma propia a cada grupo (pileta, distancias...)
}

// extend: que los parametros sean o string o number
function Opciones<T extends string | number>({
  opciones,
  elegida,
  alElegir,
  sufijo = "",
  titulo,
  clase = "",
}: Props<T>) {
  return (
    <fieldset className={`grupo ${clase}`}>
      {titulo ? <legend>{titulo}</legend> : null}
      <div className="opciones">
        {opciones.map((opcion) => (
          <button
            type="button"
            key={opcion}
            className={elegida === opcion ? "opcion activa" : "opcion"}
            aria-pressed={elegida === opcion}
            onClick={() => alElegir(opcion)}
          >
            {/* los textos (crol, completo...) van con mayúscula inicial; los números no se tocan */}
            {typeof opcion === "string" ? primeraMayuscula(opcion) : opcion}
            {sufijo}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default Opciones
