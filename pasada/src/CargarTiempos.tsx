import { useState } from 'react'
import { textoACentesimas, centesimasATexto } from './tiempo'
import type { Pileta, Estilo, TipoDeTrabajo, Material, Contexto, Pasada } from './tipos'
import { ajustarMateriales, alternarMaterial } from './materiales'
import Opciones from './Opciones'
import SelectorMateriales from './SelectorMateriales'

// Las listas son constantes: van afuera del componente
const PILETAS: Pileta[] = [25, 50]
const ESTILOS: Estilo[] = ["crol", "espalda", "pecho", "mariposa", "combinado"]
const DISTANCIAS: number[] = [25, 50, 100, 200, 400, 800, 1500]
const TRABAJO: TipoDeTrabajo[] = ["completo", "brazada", "patada"]
const CONTEXTOS: Contexto[] = ["entrenamiento", "competencia"]

function CargarTiempo() {
  // (variable) texto = estado actual (lee); setTexto = función que lo cambia
  const [texto, setTexto] = useState("")
  const [pileta, setPileta] = useState<Pileta>(25) // valor por defecto 25
  const [estilo, setEstilo] = useState<Estilo>("crol")
  const [distancia, setDistancia] = useState<number>(100)
  const [trabajo, setTrabajo] = useState<TipoDeTrabajo>("completo")
  const [materiales, setMateriales] = useState<Material[]>([]) // [] = sin material
  const [contexto, setContexto] = useState<Contexto>("entrenamiento") // por ahora siempre entrenamiento
  const [pasadas, setPasadas] = useState<Pasada[]>([]) // las pasadas guardadas (en memoria)
  const centesimas = textoACentesimas(texto)

  // Solo se guarda con un tiempo válido. Vacío o inválido (ej: "abc") => centesimas es null.
  // (Guardar sin tiempo, como serie incompleta, queda para cuando haya series: Fase 4)
  const puedeGuardar = centesimas !== null

  function guardar() {
    if (centesimas === null) return
    const nueva: Pasada = {
      estilo,
      tipo: trabajo,
      pileta,
      distanciaM: distancia,
      materiales,
      tiempoCs: centesimas,
      contexto,
    }
    // No se modifica la lista: se arma una nueva con la pasada al final
    setPasadas([...pasadas, nueva])
    setTexto("") // se vacía el tiempo para cargar el siguiente
  }

  // Al cambiar el tipo hay que actualizar DOS estados: el tipo y los materiales
  // (la selección se corrige sola: saca bloqueados y agrega obligatorios)
  function cambiarTrabajo(nuevo: TipoDeTrabajo) {
    setTrabajo(nuevo)
    setMateriales(ajustarMateriales(nuevo, materiales))
  }

  let mensaje: string
  if (texto === "") {
    mensaje = "Escribí un tiempo para guardar"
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
      <Opciones opciones={CONTEXTOS} elegida={contexto} alElegir={setContexto} />

      <button onClick={guardar} disabled={!puedeGuardar}>Guardar</button>

      <h2>Mis tiempos</h2>
      {pasadas.length === 0 ? <p>Todavía no cargaste ninguna pasada.</p> : null}
      <ul>
        {/* key = posición: por ahora Pasada no tiene id */}
        {pasadas.map((p, i) => (
          <li key={i}>
            {p.estilo} {p.distanciaM} m ({p.tipo}, pileta {p.pileta} m, {p.contexto}),{" "}
            {p.materiales.length === 0 ? "sin material" : p.materiales.join(", ")}:{" "}
            {p.tiempoCs === null ? "Sin tiempo" : centesimasATexto(p.tiempoCs)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CargarTiempo
