import { it, expect } from 'vitest'
import { distanciasPosibles, ajustarDistancia } from './distancias'

// ---- distanciasPosibles(estilo, pileta) ----
it('crol: de 25 hasta 1500', () => {
  expect(distanciasPosibles('crol', 25)).toEqual([25, 50, 100, 200, 400, 800, 1500])
})
it('espalda, pecho y mariposa: hasta 200', () => {
  expect(distanciasPosibles('espalda', 25)).toEqual([25, 50, 100, 200])
  expect(distanciasPosibles('pecho', 25)).toEqual([25, 50, 100, 200])
  expect(distanciasPosibles('mariposa', 25)).toEqual([25, 50, 100, 200])
})
it('combinado en pileta de 25: 100, 200 y 400', () => {
  expect(distanciasPosibles('combinado', 25)).toEqual([100, 200, 400])
})
it('combinado en pileta de 50: sin el 100', () => {
  expect(distanciasPosibles('combinado', 50)).toEqual([200, 400])
})
it('la pileta no cambia las distancias de los otros estilos', () => {
  expect(distanciasPosibles('crol', 50)).toEqual(distanciasPosibles('crol', 25))
  expect(distanciasPosibles('mariposa', 50)).toEqual(distanciasPosibles('mariposa', 25))
})
it('devuelve una copia: modificarla no afecta a la siguiente llamada', () => {
  const lista = distanciasPosibles('pecho', 25)
  lista.push(9999)
  expect(distanciasPosibles('pecho', 25)).toEqual([25, 50, 100, 200])
})

// ---- ajustarDistancia(estilo, pileta, distancia) ----
it('si la distancia es válida, la deja igual', () => {
  expect(ajustarDistancia('crol', 25, 800)).toBe(800)
  expect(ajustarDistancia('mariposa', 25, 100)).toBe(100)
})
it('crol 800 pasa a mariposa: queda en 200, la más cercana', () => {
  expect(ajustarDistancia('mariposa', 25, 800)).toBe(200)
})
it('crol 1500 pasa a combinado: queda en 400', () => {
  expect(ajustarDistancia('combinado', 25, 1500)).toBe(400)
})
it('crol 25 pasa a combinado: queda en 100 (la más chica)', () => {
  expect(ajustarDistancia('combinado', 25, 25)).toBe(100)
})
it('combinado 100 pasa a pileta de 50: queda en 200', () => {
  expect(ajustarDistancia('combinado', 50, 100)).toBe(200)
})
