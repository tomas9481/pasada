import type { Material, TipoDeTrabajo } from './tipos'
import { estaBloqueado, esObligatorio } from './materiales'
import { NOMBRE_MATERIAL } from './nombres'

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
// Los bloqueados y los obligatorios quedan apagados (no se pueden tocar),
// pero se ven distinto: el bloqueado va tachado y el obligatorio va marcado.
function SelectorMateriales({ tipo, elegidos, alTocar }: Props) {
  return (
    <fieldset className="grupo">
      <legend>Material (podés elegir varios)</legend>
      <div className="opciones">
        {MATERIALES.map((material) => {
          const elegido = elegidos.includes(material)
          const obligatorio = esObligatorio(tipo, material)
          const clases = ["opcion"]
          if (elegido) clases.push("activa")
          if (obligatorio) clases.push("obligatoria")
          return (
            <button
              type="button"
              key={material}
              className={clases.join(" ")}
              aria-pressed={elegido}
              disabled={estaBloqueado(tipo, material) || obligatorio}
              onClick={() => alTocar(material)}
            >
              {NOMBRE_MATERIAL[material]}
            </button>
          )
        })}
      </div>
      {/* null no dibuja nada: "Sin material" aparece solo con la lista vacía */}
      {elegidos.length === 0 ? <p className="ayuda">Sin material</p> : null}
    </fieldset>
  )
}

export default SelectorMateriales
