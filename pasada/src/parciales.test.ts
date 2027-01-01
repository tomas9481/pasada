import { it, expect } from 'vitest'
import {
  intervalosPosibles,
  intervaloSugerido,
  puntosParciales,
  parcialesValidos,
} from './parciales'

// ---- intervalosPosibles(pileta, distancia) ----
it('25 m y 25 m de pileta: no hay parciales', () => {
  expect(intervalosPosibles(25, 25)).toEqual([])
})
it('50 m en pileta de 25: cada 25', () => {
  expect(intervalosPosibles(25, 50)).toEqual([25])
})
it('50 m en pileta de 50: no hay parciales', () => {
  expect(intervalosPosibles(50, 50)).toEqual([])
})
it('100 m en pileta de 25: cada 25 o 50', () => {
  expect(intervalosPosibles(25, 100)).toEqual([25, 50])
})
it('100 m en pileta de 50: cada 50', () => {
  expect(intervalosPosibles(50, 100)).toEqual([50])
})
it('200 m: cada 50 o 100 (sin el de 25), en cualquier pileta', () => {
  expect(intervalosPosibles(25, 200)).toEqual([50, 100])
  expect(intervalosPosibles(50, 200)).toEqual([50, 100])
})
it('400, 800 y 1500 m: solo cada 100, en cualquier pileta', () => {
  expect(intervalosPosibles(25, 400)).toEqual([100])
  expect(intervalosPosibles(25, 800)).toEqual([100])
  expect(intervalosPosibles(25, 1500)).toEqual([100])
  expect(intervalosPosibles(50, 400)).toEqual([100])
  expect(intervalosPosibles(50, 1500)).toEqual([100])
})

// ---- intervaloSugerido(pileta, distancia) ----
it('sugerido en 400, 800 y 1500: cada 100', () => {
  expect(intervaloSugerido(25, 400)).toBe(100)
  expect(intervaloSugerido(25, 800)).toBe(100)
  expect(intervaloSugerido(25, 1500)).toBe(100)
})
it('sugerido en 100 y 200: cada 50', () => {
  expect(intervaloSugerido(25, 100)).toBe(50)
  expect(intervaloSugerido(25, 200)).toBe(50)
  expect(intervaloSugerido(50, 100)).toBe(50)
})
it('sugerido en 50 m: cada 25', () => {
  expect(intervaloSugerido(25, 50)).toBe(25)
})
it('sin intervalos posibles: null', () => {
  expect(intervaloSugerido(25, 25)).toBeNull()
  expect(intervaloSugerido(50, 50)).toBeNull()
})

// ---- puntosParciales(distancia, intervalo) ----
it('200 m cada 50: en 50, 100 y 150', () => {
  expect(puntosParciales(200, 50)).toEqual([50, 100, 150])
})
it('100 m cada 25: en 25, 50 y 75', () => {
  expect(puntosParciales(100, 25)).toEqual([25, 50, 75])
})
it('400 m cada 100: en 100, 200 y 300', () => {
  expect(puntosParciales(400, 100)).toEqual([100, 200, 300])
})
it('50 m cada 25: solo el 25', () => {
  expect(puntosParciales(50, 25)).toEqual([25])
})
it('1500 m cada 100: 14 puntos (el 15 es el total)', () => {
  expect(puntosParciales(1500, 100)).toHaveLength(14)
})
it('un intervalo de 0 no da puntos (y no se cuelga)', () => {
  expect(puntosParciales(200, 0)).toEqual([])
})

// ---- parcialesValidos(parciales, total) ----
it('parciales crecientes y menores al total: válidos', () => {
  expect(parcialesValidos([3000, 6200, 9500], 12800)).toBe(true)
})
it('sin parciales cargados: válido', () => {
  expect(parcialesValidos([], 12800)).toBe(true)
  expect(parcialesValidos([null, null], 12800)).toBe(true)
})
it('un casillero vacío en el medio se salta', () => {
  expect(parcialesValidos([3000, null, 9500], 12800)).toBe(true)
})
it('un parcial menor que el anterior: inválido', () => {
  expect(parcialesValidos([6200, 3000], 12800)).toBe(false)
})
it('dos parciales iguales: inválido', () => {
  expect(parcialesValidos([3000, 3000], 12800)).toBe(false)
})
it('un parcial igual o mayor que el total: inválido', () => {
  expect(parcialesValidos([3000, 12800], 12800)).toBe(false)
  expect(parcialesValidos([3000, 15000], 12800)).toBe(false)
})
it('con el total todavía sin cargar, solo se controla el orden', () => {
  expect(parcialesValidos([3000, 6200], null)).toBe(true)
  expect(parcialesValidos([6200, 3000], null)).toBe(false)
})
