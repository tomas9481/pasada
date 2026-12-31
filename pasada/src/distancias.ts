import type { Estilo, Pileta } from './tipos'

// Qué distancias se nadan en cada estilo
const DISTANCIAS_POR_ESTILO: Record<Estilo, number[]> = {
  crol: [25, 50, 100, 200, 400, 800, 1500],
  espalda: [25, 50, 100, 200],
  pecho: [25, 50, 100, 200],
  mariposa: [25, 50, 100, 200],
  combinado: [100, 200, 400],
}

// Distancias que se pueden elegir para ese estilo en esa pileta.
// Excepción: el combinado de 100 m solo se nada en pileta de 25.
export function distanciasPosibles(estilo: Estilo, pileta: Pileta): number[] {
  const lista = DISTANCIAS_POR_ESTILO[estilo]
  if (estilo === "combinado" && pileta === 50) {
    return lista.filter((distancia) => distancia !== 100)
  }
  // [...lista] devuelve una copia, así nadie modifica la tabla de arriba
  return [...lista]
}

// Si la distancia elegida ya no existe para ese estilo y pileta
// (por ejemplo, 800 al pasar de crol a mariposa), devuelve la más cercana.
export function ajustarDistancia(
  estilo: Estilo,
  pileta: Pileta,
  distancia: number,
): number {
  const posibles = distanciasPosibles(estilo, pileta)
  if (posibles.includes(distancia)) {
    return distancia
  }
  // reduce recorre la lista quedándose con la más cercana a la distancia elegida
  return posibles.reduce((mejor, actual) =>
    Math.abs(actual - distancia) < Math.abs(mejor - distancia) ? actual : mejor,
  )
}
