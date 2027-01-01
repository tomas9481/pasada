import type { Pileta } from './tipos'

// Cada cuántos metros se puede anotar un parcial.
// Son múltiplos del largo de pileta, menores que la prueba, y la tienen que dividir exacto.
// Para no llenar la pantalla de casilleros que nadie usa:
// - 400 m o más: solo cada 100
// - 200 m: cada 50 o 100
// - 100 m o menos: cada 25 (solo en pileta de 25), 50 o 100
export function intervalosPosibles(pileta: Pileta, distancia: number): number[] {
  let candidatos: number[]
  if (distancia >= 400) {
    candidatos = [100]
  } else if (distancia >= 200) {
    candidatos = [50, 100]
  } else {
    candidatos = pileta === 25 ? [25, 50, 100] : [50, 100]
  }
  return candidatos.filter((intervalo) => intervalo < distancia && distancia % intervalo === 0)
}

// El intervalo que viene marcado: cada 100 m en 400 o más, cada 50 m en 100 y 200,
// y cada 25 m en 50. Si ese no está disponible (por la pileta), se usa el primero que haya.
// Da null si no hay ningún intervalo posible.
export function intervaloSugerido(pileta: Pileta, distancia: number): number | null {
  const posibles = intervalosPosibles(pileta, distancia)
  if (posibles.length === 0) {
    return null
  }
  const preferido = distancia >= 400 ? 100 : distancia >= 100 ? 50 : 25
  return posibles.includes(preferido) ? preferido : posibles[0]
}

// En qué metros se anota un parcial. El último punto (la distancia total)
// es el tiempo principal, por eso no está en la lista.
// Ejemplo: 200 m cada 50 da [50, 100, 150]
export function puntosParciales(distancia: number, intervalo: number): number[] {
  const puntos: number[] = []
  if (intervalo <= 0) {
    return puntos
  }
  for (let metros = intervalo; metros < distancia; metros += intervalo) {
    puntos.push(metros)
  }
  return puntos
}

// Los parciales son tiempos ACUMULADOS, entonces:
// - cada uno tiene que ser mayor que el anterior cargado
// - todos tienen que ser menores que el tiempo total (si ya se cargó)
// Un casillero vacío (null) se salta: se puede dejar sin anotar.
export function parcialesValidos(
  parciales: (number | null)[],
  total: number | null,
): boolean {
  let anterior = 0
  for (const parcial of parciales) {
    if (parcial === null) {
      continue
    }
    if (parcial <= anterior) {
      return false
    }
    if (total !== null && parcial >= total) {
      return false
    }
    anterior = parcial
  }
  return true
}
