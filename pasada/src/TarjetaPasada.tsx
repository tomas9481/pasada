import { centesimasATexto } from './tiempo'
import { NOMBRE_MATERIAL, primeraMayuscula, fechaParaMostrar } from './nombres'
import type { Pasada } from './tipos'

type Props = {
  pasada: Pasada
}

// Una pasada guardada. El borde de la izquierda dice el contexto
// (color de carril = entrenamiento, color de boya = competencia).
function TarjetaPasada({ pasada }: Props) {
  const esEntrenamiento = pasada.contexto === "entrenamiento"
  const parciales = pasada.parciales.map((c) => (c === null ? "-" : centesimasATexto(c)))

  return (
    <li className={esEntrenamiento ? "tarjeta" : "tarjeta competencia"}>
      <div className="tarjeta-cabecera">
        <div>
          <p className="prueba">{primeraMayuscula(pasada.estilo)} {pasada.distanciaM} m</p>
          <p className="detalle">
            {primeraMayuscula(esEntrenamiento ? pasada.tipo : pasada.contexto)}, pileta de {pasada.pileta} m
          </p>
          {esEntrenamiento ? (
            <p className="detalle">
              {pasada.materiales.length === 0
                ? "Sin material"
                : pasada.materiales.map((m) => NOMBRE_MATERIAL[m]).join(", ")}
            </p>
          ) : null}
          <p className="detalle">{fechaParaMostrar(pasada.fecha)}</p>
        </div>
        <span className="tiempo-tarjeta">
          {pasada.tiempoCs === null ? "Sin tiempo" : centesimasATexto(pasada.tiempoCs)}
        </span>
      </div>
      {parciales.length > 0 ? (
        <p className="parciales-tarjeta">Parciales: {parciales.join(" / ")}</p>
      ) : null}
      {pasada.comentarios !== "" ? <p className="comentario-tarjeta">{pasada.comentarios}</p> : null}
    </li>
  )
}

export default TarjetaPasada
