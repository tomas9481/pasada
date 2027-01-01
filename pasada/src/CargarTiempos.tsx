import { useState } from 'react'
import { centesimasATexto } from './tiempo'
import { digitosACentesimas } from './digitosTiempo'
import type { Pileta, Estilo, TipoDeTrabajo, Material, Contexto, Pasada } from './tipos'
import { ajustarMateriales, alternarMaterial } from './materiales'
import { fechaLocal } from './fecha'
import { distanciasPosibles, ajustarDistancia } from './distancias'
import {
  intervalosPosibles,
  intervaloSugerido,
  puntosParciales,
  parcialesValidos,
} from './parciales'
import Opciones from './Opciones'
import SelectorMateriales from './SelectorMateriales'
import EntradaTiempo from './EntradaTiempo'

// Las listas son constantes: van afuera del componente
const PILETAS: Pileta[] = [25, 50]
const ESTILOS: Estilo[] = ["crol", "espalda", "pecho", "mariposa", "combinado"]
const TRABAJO: TipoDeTrabajo[] = ["completo", "brazada", "patada"]
const CONTEXTOS: Contexto[] = ["entrenamiento", "competencia"]

function CargarTiempo() {
  // (variable) digitos = estado actual (lee); setDigitos = función que lo cambia.
  // Del tiempo se guardan solo los dígitos ("10532"), el formato 1:05.32 se arma al mostrarlo.
  const [digitos, setDigitos] = useState("")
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

  // Parciales (opcionales): si el nadador quiere anotarlos, cada cuántos metros,
  // y los dígitos de cada casillero (la clave es el metro donde se anota, ej: 50)
  const [quiereParciales, setQuiereParciales] = useState(false)
  const [intervaloElegido, setIntervaloElegido] = useState<number | null>(null)
  const [parcialesDigitos, setParcialesDigitos] = useState<Record<number, string>>({})

  const centesimas = digitosACentesimas(digitos)

  // Valores calculados a partir del estado (se recalculan solos en cada redibujado)
  const intervalos = intervalosPosibles(pileta, distancia)
  // Si no eligió intervalo (o el elegido ya no existe), se usa el sugerido
  const intervaloActivo =
    intervaloElegido !== null && intervalos.includes(intervaloElegido)
      ? intervaloElegido
      : intervaloSugerido(pileta, distancia)
  const mostrarParciales = quiereParciales && intervaloActivo !== null
  const puntos = mostrarParciales ? puntosParciales(distancia, intervaloActivo) : []
  const parciales = puntos.map((metros) => digitosACentesimas(parcialesDigitos[metros] ?? ""))
  const parcialesCargados = parciales.filter((p) => p !== null).length
  const parcialesOk = parcialesValidos(parciales, centesimas)

  // Solo se guarda con un tiempo válido (vacío o segundos de 60 para arriba dan null),
  // con una fecha y con parciales válidos.
  // (Guardar sin tiempo, como serie incompleta, queda para cuando haya series: Fase 4)
  const puedeGuardar = centesimas !== null && fecha !== "" && parcialesOk

  function guardar() {
    if (centesimas === null || fecha === "" || !parcialesOk) return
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
      parciales,
    }
    // No se modifica la lista: se arma una nueva con la pasada al final
    setPasadas([...pasadas, nueva])
    // Se vacían el tiempo, los parciales y el comentario (son de ESTA pasada).
    // La fecha queda: en un entrenamiento todas las pasadas son del mismo día.
    setDigitos("")
    setParcialesDigitos({})
    setComentarios("")
  }

  // Los parciales dependen de la pileta y la distancia: si cambia alguna,
  // se borra lo que se había anotado (ya no corresponde a los mismos metros)
  function reiniciarParciales() {
    setIntervaloElegido(null)
    setParcialesDigitos({})
  }

  // Las distancias dependen del estilo y de la pileta: si cambia alguno de los dos,
  // la distancia elegida se corrige sola (igual que los materiales con el tipo)
  function cambiarEstilo(nuevo: Estilo) {
    setEstilo(nuevo)
    setDistancia(ajustarDistancia(nuevo, pileta, distancia))
    reiniciarParciales()
  }

  function cambiarPileta(nueva: Pileta) {
    setPileta(nueva)
    setDistancia(ajustarDistancia(estilo, nueva, distancia))
    reiniciarParciales()
  }

  function cambiarDistancia(nueva: number) {
    setDistancia(nueva)
    reiniciarParciales()
  }

  function cambiarIntervalo(nuevo: number) {
    setIntervaloElegido(nuevo)
    setParcialesDigitos({}) // los casilleros son otros, se empieza de cero
  }

  function cambiarParcial(metros: number, nuevos: string) {
    // se copia el objeto y se cambia un solo casillero (no se modifica el original)
    setParcialesDigitos({ ...parcialesDigitos, [metros]: nuevos })
  }

  // Al cambiar el tipo hay que actualizar DOS estados: el tipo y los materiales
  // (la selección se corrige sola: saca bloqueados y agrega obligatorios)
  function cambiarTrabajo(nuevo: TipoDeTrabajo) {
    setTrabajo(nuevo)
    setMateriales(ajustarMateriales(nuevo, materiales))
  }

  // En competencia no hay materiales ni se distingue brazada/patada: se nada la prueba completa.
  // Al pasar a competencia se deja "completo" y sin material, así lo que se guarda
  // es siempre consistente (y se puede comparar con otras pasadas completas).
  function cambiarContexto(nuevo: Contexto) {
    setContexto(nuevo)
    if (nuevo === "competencia") {
      setTrabajo("completo")
      setMateriales([])
    }
  }

  let mensaje: string
  if (digitos === "") {
    mensaje = "Escribí un tiempo para guardar"
  } else if (centesimas === null) {
    mensaje = "Tiempo inválido: los segundos van de 00 a 59"
  } else {
    mensaje = `Centésimas: ${centesimas}`
  }

  return (
    <div>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      <EntradaTiempo etiqueta="Tiempo" digitos={digitos} alCambiar={setDigitos} />
      <p>{mensaje}</p>
      <Opciones opciones={PILETAS} elegida={pileta} alElegir={cambiarPileta} sufijo=" m" />
      <Opciones opciones={ESTILOS} elegida={estilo} alElegir={cambiarEstilo} />
      <Opciones
        opciones={distanciasPosibles(estilo, pileta)}
        elegida={distancia}
        alElegir={cambiarDistancia}
        sufijo=" m"
      />
      <Opciones opciones={CONTEXTOS} elegida={contexto} alElegir={cambiarContexto} />
      {/* Tipo de trabajo y materiales: solo en entrenamiento */}
      {contexto === "entrenamiento" ? (
        <div>
          <Opciones opciones={TRABAJO} elegida={trabajo} alElegir={cambiarTrabajo} />
          <SelectorMateriales
            tipo={trabajo}
            elegidos={materiales}
            alTocar={(material) => setMateriales(alternarMaterial(trabajo, materiales, material))}
          />
        </div>
      ) : null}

      {/* Parciales: opcionales. Si no hay intervalos posibles (ej: 25 m) no aparece nada */}
      {intervalos.length > 0 ? (
        <div>
          <button onClick={() => setQuiereParciales(!quiereParciales)}>
            {quiereParciales ? "No anotar parciales" : "¿Querés anotar los parciales?"}
          </button>
          {mostrarParciales ? (
            <div>
              <p>Cada cuántos metros:</p>
              <Opciones
                opciones={intervalos}
                elegida={intervaloActivo}
                alElegir={cambiarIntervalo}
                sufijo=" m"
              />
              <p>Anotá lo que marcaba el reloj al pasar, no cada tramo suelto.</p>
              {puntos.map((metros) => (
                <EntradaTiempo
                  key={metros}
                  etiqueta={`A los ${metros} m`}
                  digitos={parcialesDigitos[metros] ?? ""}
                  alCambiar={(nuevos) => cambiarParcial(metros, nuevos)}
                />
              ))}
              <p>{parcialesCargados} de {puntos.length} parciales cargados</p>
              {!parcialesOk ? (
                <p>Cada parcial tiene que ser mayor que el anterior y menor que el tiempo total.</p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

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
            {p.fecha}: {p.estilo} {p.distanciaM} m ({p.contexto === "entrenamiento" ? `${p.tipo}, ` : ""}pileta {p.pileta} m, {p.contexto})
            {p.contexto === "entrenamiento"
              ? `, ${p.materiales.length === 0 ? "sin material" : p.materiales.join(", ")}`
              : ""}
            :{" "}
            {p.tiempoCs === null ? "Sin tiempo" : centesimasATexto(p.tiempoCs)}
            {p.parciales.length > 0
              ? ` [parciales: ${p.parciales.map((c) => (c === null ? "-" : centesimasATexto(c))).join(" / ")}]`
              : ""}
            {p.comentarios !== "" ? ` (${p.comentarios})` : ""}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CargarTiempo
