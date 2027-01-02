import { useEffect, useRef } from 'react'

type Props = {
  abierto: boolean
  titulo: string
  texto: string
  textoConfirmar: string
  alConfirmar: () => void
  alCancelar: () => void
}

// Cartel de confirmación. Usa la etiqueta <dialog> del navegador: al abrirse con
// showModal() tapa el resto, atrapa el foco y se cierra con Esc sin código extra.
function Confirmar({ abierto, titulo, texto, textoConfirmar, alConfirmar, alCancelar }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialogo = ref.current
    if (!dialogo) return
    if (abierto && !dialogo.open) dialogo.showModal()
    if (!abierto && dialogo.open) dialogo.close()
  }, [abierto])

  return (
    // onClose se dispara también con Esc: así el estado de afuera siempre queda al día
    <dialog ref={ref} className="confirmar" onClose={alCancelar} aria-labelledby="confirmar-titulo">
      <h2 id="confirmar-titulo">{titulo}</h2>
      <p>{texto}</p>
      <div className="confirmar-botones">
        {/* el foco arranca en Cancelar: la opción segura */}
        <button type="button" className="boton-secundario" autoFocus onClick={alCancelar}>
          Cancelar
        </button>
        <button type="button" className="boton-confirmar" onClick={alConfirmar}>
          {textoConfirmar}
        </button>
      </div>
    </dialog>
  )
}

export default Confirmar
