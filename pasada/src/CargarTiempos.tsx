import { useState } from 'react'
import { textoACentesimas } from './tiempo'
import type { Pileta, Estilo, TipoDeTrabajo, Material } from './tipos'
import { ajustarMateriales, alternarMaterial } from './materiales'
import Opciones from './Opciones'
import SelectorMateriales from './SelectorMateriales'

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
  const [materiales, setMateriales] = useState<Material[]>([]) // [] = sin material
  const centesimas = textoACentesimas(texto)

  // Al cambiar el tipo hay que actualizar DOS estados: el tipo y los materiales
  // (la selección se corrige sola: saca bloqueados y agrega obligatorios)
  function cambiarTrabajo(nuevo: TipoDeTrabajo) {
    setTrabajo(nuevo)
    setMateriales(ajustarMateriales(nuevo, materiales))
  }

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
      <Opciones opciones={TRABAJO} elegida={trabajo} alElegir={cambiarTrabajo} />
      <SelectorMateriales
        tipo={trabajo}
        elegidos={materiales}
        alTocar={(material) => setMateriales(alternarMaterial(trabajo, materiales, material))}
      />
    </div>
  )
}

export default CargarTiempo
