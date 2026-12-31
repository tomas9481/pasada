import type { Material, TipoDeTrabajo } from './tipos'
import { estaBloqueado, esObligatorio } from './materiales'

// Los botones se dibujan en este orden
const MATERIALES: Material[] = [
  "aletas",
  "manoplas",
  "snorkel",
  "paracaidas",
  "pull_buoy",
  "tabla",
  "liga",
]

type Props = {
  tipo: TipoDeTrabajo
  elegidos: Material[] 
  //lo que recibe => lo que devuelve
  alTocar: (material: Material) => void
}

// Botones de material: se pueden elegir varios a la vez.
// Los bloqueados y los obligatorios quedan apagados (no se pueden tocar).
function SelectorMateriales({ tipo, elegidos, alTocar }: Props) {
  return (
    <div>
      {MATERIALES.map((material) => (
        <button
          key={material}
          disabled={estaBloqueado(tipo, material) || esObligatorio(tipo, material)}
          onClick={() => alTocar(material)}
        >
          {elegidos.includes(material) ? " ok  " : ""}
          {material}
        </button>
      ))}
      {/* null no dibuja nada: "Sin material" aparece solo con la lista vacÃ­a */}
      {elegidos.length === 0 ? <p>Sin material</p> : null}
    </div>
  )
}

export default SelectorMateriales
