// Grupo de botones donde se elige UNA opción de una lista.
// T es "el tipo de las opciones": Estilo, number, TipoDeTrabajo, etc.
type Props<T> = {
  opciones: T[]            // la lista de botones a dibujar
  elegida: T               // la opción elegida ahora (el estado)
  alElegir: (valor: T) => void  // qué hacer al tocar un botón (el setX)
  sufijo?: string          // texto opcional detrás de cada opción, ej: " m"
}

// extend: que los parametros sean o string o number
function Opciones<T extends string | number>({
  opciones,
  elegida,
  alElegir,
  sufijo = "",
}: Props<T>) {
  return (
    <div>
      {opciones.map((opcion) => (
        <button key={opcion} onClick={() => alElegir(opcion)}>
          {elegida === opcion ? "✓ " : ""}
          {opcion}
          {sufijo}
        </button>
      ))}
    </div>
  )
}

export default Opciones
