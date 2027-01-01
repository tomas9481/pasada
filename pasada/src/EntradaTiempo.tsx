import { useId } from 'react'
import { digitosDesdeTexto, digitosATexto, MAX_DIGITOS } from './digitosTiempo'

type Props = {
  etiqueta: string                    // lo que se lee arriba del campo, ej: "Tiempo" o "A los 50 m"
  digitos: string                     // lo que se escribió: solo dígitos, ej: "10532"
  alCambiar: (digitos: string) => void
  variante?: "tablero" | "parcial"    // tablero = el tiempo principal (grande); parcial = casillero chico
  ayuda?: string                      // texto de ayuda debajo (solo en el tablero)
  hayError?: boolean                  // pinta la ayuda como error
}

// Campo de tiempo tipo calculadora: los dígitos entran por la derecha.
// Escribís 1, 0, 5, 3, 2 y se ve 1:05.32. Borrar saca el último dígito.
// Sirve para el tiempo principal y para cada parcial.
function EntradaTiempo({
  etiqueta,
  digitos,
  alCambiar,
  variante = "parcial",
  ayuda = "",
  hayError = false,
}: Props) {
  // useId da un id único para unir la etiqueta con su campo
  const id = useId()

  const campo = (
    <input
      id={id}
      inputMode="numeric"           // en el celular abre el teclado numérico
      autoComplete="off"
      placeholder="0:00.00"
      // vacío se deja en blanco para que se vea el placeholder
      value={digitos === "" ? "" : digitosATexto(digitos)}
      onChange={(e) => {
        const nuevos = digitosDesdeTexto(e.target.value)
        // si ya hay 6 dígitos, el dígito de más se ignora
        if (nuevos.length <= MAX_DIGITOS) {
          alCambiar(nuevos)
        }
      }}
    />
  )

  if (variante === "tablero") {
    return (
      <div className="tablero">
        <label htmlFor={id}>{etiqueta}</label>
        {campo}
        <p className={hayError ? "ayuda error" : "ayuda"} aria-live="polite">{ayuda}</p>
      </div>
    )
  }

  return (
    <div className="parcial">
      <label htmlFor={id}>{etiqueta}</label>
      {campo}
    </div>
  )
}

export default EntradaTiempo
