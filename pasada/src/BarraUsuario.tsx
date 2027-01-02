import { useState } from 'react'
import Confirmar from './Confirmar'
import { salir } from './sesion'
import './Acceso.css'

type Props = {
  nombre: string
}

// Franja de arriba con el nombre del nadador y el botón para salir.
function BarraUsuario({ nombre }: Props) {
  const [preguntando, setPreguntando] = useState(false)

  return (
    <div className="barra-usuario">
      <span className="barra-nombre">{nombre}</span>
      <button type="button" className="boton-salir" onClick={() => setPreguntando(true)}>
        Cerrar sesión
      </button>
      <Confirmar
        abierto={preguntando}
        titulo="¿Cerrar sesión?"
        texto="Para cargar tiempos vas a tener que iniciar sesión de nuevo."
        textoConfirmar="Cerrar sesión"
        alConfirmar={() => {
          setPreguntando(false)
          void salir()
        }}
        alCancelar={() => setPreguntando(false)}
      />
    </div>
  )
}

export default BarraUsuario
