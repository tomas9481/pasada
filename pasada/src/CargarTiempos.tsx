import { useState } from 'react'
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
import TarjetaPasada from './TarjetaPasada'
import './CargarTiempos.css'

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
  const [contexto, setContexto] = useState<Contexto>("entrenamiento")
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

  // Texto de ayuda debajo del tiempo
  const tiempoConError = digitos !== "" && centesimas === null
  let ayudaTiempo: string
  if (digitos === "") {
    ayudaTiempo = "Los dígitos entran por la derecha: 1, 0, 5, 3 y 2 dan 1:05.32"
  } else if (centesimas === null) {
    ayudaTiempo = "Tiempo inválido: los segundos van de 00 a 59"
  } else {
    ayudaTiempo = ""
  }

  return (
    <main className="pantalla">
      <header className="encabezado">
        <h1>Cargar tiempo</h1>
        <p>Si te olvidás un parcial, dejalo vacío.</p>
      </header>
      <div className="corcho" aria-hidden="true" />

      <div className="formulario">
        <div className="campo">
          <label className="etiqueta" htmlFor="fecha">Fecha</label>
          <input id="fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        </div>

        <Opciones titulo="Contexto" clase="contexto" opciones={CONTEXTOS} elegida={contexto} alElegir={cambiarContexto} />
        <Opciones titulo="Pileta" clase="pileta" opciones={PILETAS} elegida={pileta} alElegir={cambiarPileta} sufijo=" m" />
        <Opciones titulo="Estilo" opciones={ESTILOS} elegida={estilo} alElegir={cambiarEstilo} />
        <Opciones
          titulo="Prueba (metros)"
          clase="distancias"
          opciones={distanciasPosibles(estilo, pileta)}
          elegida={distancia}
          alElegir={cambiarDistancia}
        />

        {/* Tipo de trabajo y materiales: solo en entrenamiento */}
        {contexto === "entrenamiento" ? (
          <>
            <Opciones titulo="Tipo de trabajo" clase="tipo" opciones={TRABAJO} elegida={trabajo} alElegir={cambiarTrabajo} />
            <SelectorMateriales
              tipo={trabajo}
              elegidos={materiales}
              alTocar={(material) => setMateriales(alternarMaterial(trabajo, materiales, material))}
            />
          </>
        ) : null}

        <EntradaTiempo
          variante="tablero"
          etiqueta="Tiempo"
          digitos={digitos}
          alCambiar={setDigitos}
          ayuda={ayudaTiempo}
          hayError={tiempoConError}
        />

        {/* Parciales: opcionales. Si no hay intervalos posibles (ej: 25 m) no aparece nada */}
        {intervalos.length > 0 ? (
          <fieldset className="grupo parciales">
            <legend>Parciales</legend>
            <button
              type="button"
              className="boton-secundario"
              aria-expanded={quiereParciales}
              onClick={() => setQuiereParciales(!quiereParciales)}
            >
              {quiereParciales ? "No anotar parciales" : "¿Querés anotar los parciales?"}
            </button>
            {mostrarParciales ? (
              <div className="parciales-detalle">
                <Opciones
                  titulo="Cada cuántos metros"
                  opciones={intervalos}
                  elegida={intervaloActivo}
                  alElegir={cambiarIntervalo}
                  sufijo=" m"
                />
                <p className="ayuda">Anotá lo que marcaba el reloj al pasar, no cada tramo suelto.</p>
                <div className="parciales-grilla">
                  {puntos.map((metros) => (
                    <EntradaTiempo
                      key={metros}
                      etiqueta={`A los ${metros} m`}
                      digitos={parcialesDigitos[metros] ?? ""}
                      alCambiar={(nuevos) => cambiarParcial(metros, nuevos)}
                    />
                  ))}
                </div>
                <p className="contador">{parcialesCargados} de {puntos.length} parciales cargados</p>
                {!parcialesOk ? (
                  <p className="aviso">Cada parcial tiene que ser mayor que el anterior y menor que el tiempo total.</p>
                ) : null}
              </div>
            ) : null}
          </fieldset>
        ) : null}

        <div className="campo">
          <label className="etiqueta" htmlFor="comentarios">Comentarios</label>
          <textarea
            id="comentarios"
            placeholder="Cómo te fue, cómo te sentiste, qué cambiarías"
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
          />
        </div>

        <div className="barra-guardar">
          <button type="button" className="guardar" onClick={guardar} disabled={!puedeGuardar}>
            Guardar tiempo
          </button>
        </div>
      </div>

      <section className="lista">
        <h2>Mis tiempos</h2>
        {pasadas.length === 0 ? (
          <p className="vacio">Todavía no cargaste ninguna pasada. Completá el formulario y tocá Guardar tiempo.</p>
        ) : null}
        <ul className="tarjetas">
          {/* key = posición: por ahora Pasada no tiene id */}
          {pasadas.map((pasada, i) => (
            <TarjetaPasada key={i} pasada={pasada} />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default CargarTiempo
