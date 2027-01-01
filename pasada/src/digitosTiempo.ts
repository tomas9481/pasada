import { textoACentesimas } from './tiempo'

// Input "tipo calculadora": los dígitos entran por la derecha.
// Se escribe 1, 0, 5, 3, 2 y se ve 1:05.32.
// Lo que se guarda en el estado son solo los dígitos ("10532").

// 6 dígitos alcanzan para un 1500 m (15:30.00 son "153000")
export const MAX_DIGITOS = 6

// Saca de un texto solo los dígitos y los ceros del principio (no aportan nada).
// Sirve tanto al escribir un número como al borrar: borrar la última letra de
// "1:05.32" deja "1:05.3", y de ahí salen los dígitos "1053".
export function digitosDesdeTexto(texto: string): string {
  return texto.replace(/\D/g, "").replace(/^0+/, "")
}

// De dígitos a texto m:ss.cc. Ejemplos: "10532" a "1:05.32", "5840" a "0:58.40", "5" a "0:00.05"
export function digitosATexto(digitos: string): string {
  const relleno = digitos.padStart(3, "0") // al menos 3 dígitos: segundos y centésimas
  const centesimas = relleno.slice(-2)
  const resto = relleno.slice(0, -2) // lo que queda antes de las centésimas
  const segundos = resto.slice(-2).padStart(2, "0")
  const minutos = resto.slice(0, -2) || "0"
  return `${minutos}:${segundos}.${centesimas}`
}

// De dígitos a centésimas, reutilizando la función que ya tenías.
// Da null si no hay dígitos o si el tiempo es inválido (segundos de 60 para arriba).
export function digitosACentesimas(digitos: string): number | null {
  if (digitos === "") {
    return null
  }
  return textoACentesimas(digitosATexto(digitos))
}
