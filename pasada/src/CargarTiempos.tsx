import { useState } from 'react'
import { textoACentesimas, centesimasATexto } from './tiempo'
import type { Pileta, Estilo, TipoDeTrabajo, Material, Contexto, Pasada } from './tipos'
import { ajustarMateriales, alternarMaterial } from './materiales'
import { fechaLocal } from './fecha'
import { distanciasPosibles, ajustarDistancia } from './distancias'
import Opciones from './Opciones'
import SelectorMateriales from './SelectorMateriales'

// Las listas son constantes: van afuera del componente
const PILETAS: Pileta[] = [25, 50]
const ESTILOS: Estilo[] = ["crol", "espalda", "pecho", "mariposa", "combinado"]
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
  // La fecha arranca en el día de hoy (hora local) y se puede cambiar.
  // () => ... hace que se calcule una sola vez, al armar el componente.
  const [fecha, setFecha] = useState(() => fechaLocal())
  const [comentarios, setComentarios] = useState("")
  const [pasadas, setPasadas] = useState<Pasada[]>([]) // las pasadas guardadas (en memoria)
  const centesimas = textoACentesimas(texto)

  // Solo se guarda con un tiempo válido (vacío o "abc" dan null) y con una fecha.
  // (Guardar sin tiempo, como serie incompleta, queda para cuando haya series: Fase 4)
  const puedeGuardar = centesimas !== null && fecha !== ""

  function guardar() {
    if (centesimas === null || fecha === "") return
    const nueva: Pasada = {
      estilo,
      tipo: trabajo,
      pileta,
      distanciaM: distancia,
      materiales,
      tiempoCs: centesimas,
      contexto,
      fecha,
      comentarios,
    }
    // No se modifica la lista: se arma una nueva con la pasada al final
    setPasadas([...pasadas, nueva])
    // Se vacían el tiempo y el comentario (son de ESTA pasada).
    // La fecha queda: en un entrenamiento todas las pasadas son del mismo día.
    setTexto("")
    setComentarios("")
  }

  // Las distancias dependen del estilo y de la pileta: si cambia alguno de los dos,
  // la distancia elegida se corrige sola (igual que los materiales con el tipo)
  function cambiarEstilo(nuevo: Estilo) {
    setEstilo(nuevo)
    setDistancia(ajustarDistancia(nuevo, pileta, distancia))
  }

  function cambiarPileta(nueva: Pileta) {
    setPileta(nueva)
    setDistancia(ajustarDistancia(estilo, nueva, distancia))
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
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>{mensaje}</p>
      <Opciones opciones={PILETAS} elegida={pileta} alElegir={cambiarPileta} sufijo=" m" />
      <Opciones opciones={ESTILOS} elegida={estilo} alElegir={cambiarEstilo} />
      <Opciones
        opciones={distanciasPosibles(estilo, pileta)}
        elegida={distancia}
        alElegir={setDistancia}
        sufijo=" m"
      />
      <Opciones opciones={TRABAJO} elegida={trabajo} alElegir={cambiarTrabajo} />
      <SelectorMateriales
        tipo={trabajo}
        elegidos={materiales}
        alTocar={(material) => setMateriales(alternarMaterial(trabajo, materiales, material))}
      />
      <Opciones opciones={CONTEXTOS} elegida={contexto} alElegir={setContexto} />
      <textarea
        placeholder="Comentarios: cómo te fue"
        value={comentarios}
        onChange={(e) => setComentarios(e.target.value)}
      />

      <button onClick={guardar} disabled={!puedeGuardar}>Guardar</button>

      <h2>Mis tiempos</h2>
      {pasadas.length === 0 ? <p>Todavía no cargaste ninguna pasada.</p> : null}
      <ul>
        {/* key = posición: por ahora Pasada no tiene id */}
        {pasadas.map((p, i) => (
          <li key={i}>
            {p.fecha}: {p.estilo} {p.distanciaM} m ({p.tipo}, pileta {p.pileta} m, {p.contexto}),{" "}
            {p.materiales.length === 0 ? "sin material" : p.materiales.join(", ")}:{" "}
            {p.tiempoCs === null ? "Sin tiempo" : centesimasATexto(p.tiempoCs)}
            {p.comentarios !== "" ? ` (${p.comentarios})` : ""}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CargarTiempo
