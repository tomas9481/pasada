import { useState } from 'react'
import { textoACentesimas } from './tiempo'
import type { Pileta, Estilo, TipoDeTrabajo } from './tipos'
import Opciones from './Opciones'

// Las listas son constantes: van afuera del componente
const PILETAS: Pileta[] = [25, 50]
const ESTILOS: Estilo[] = ["crol", "espalda", "pecho", "mariposa", "combinado"]
const DISTANCIAS: number[] = [25, 50, 100, 200, 400, 800, 1500]
const TRABAJO: TipoDeTrabajo[] = ["completo", "brazada", "patada"]

function CargarTiempo() {
  // (variable) texto = estado actual (lee); setTexto = función que lo cambia
  const [texto, setTexto] = useState("")
  const [pileta, setPileta] = useState<Pileta>(25) // valor por defecto 25
  const [estilo, setEstilo] = useState<Estilo>("crol")
  const [distancia, setDistancia] = useState<number>(100)
  const [trabajo, setTrabajo] = useState<TipoDeTrabajo>("completo")
  const centesimas = textoACentesimas(texto)

  let mensaje: string
  if (texto === "") {
    mensaje = "¡Escribí algún tiempo!"
  } else if (centesimas === null) {
    mensaje = "Tiempo inválido"
  } else {
    mensaje = `Centésimas: ${centesimas}`
  }

  return (
    <div>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>{mensaje}</p>
      <Opciones opciones={PILETAS} elegida={pileta} alElegir={setPileta} sufijo=" m" />
      <Opciones opciones={ESTILOS} elegida={estilo} alElegir={setEstilo} />
      <Opciones opciones={DISTANCIAS} elegida={distancia} alElegir={setDistancia} sufijo=" m" />
      <Opciones opciones={TRABAJO} elegida={trabajo} alElegir={setTrabajo} />
    </div>
  )
}

export default CargarTiempo
