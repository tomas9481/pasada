import { it, expect } from 'vitest'
import { ordenarMateriales, estaBloqueado, esObligatorio } from './materiales'
import type { Material } from './tipos'

it('ordena alfabéticamente: tabla y aletas a aletas y tabla', () => {
  expect(ordenarMateriales(['tabla', 'aletas'])).toEqual(['aletas', 'tabla'])
})
it('una lista ya ordenada queda igual', () => {
  expect(ordenarMateriales(['aletas', 'tabla'])).toEqual(['aletas', 'tabla'])
})
it('una lista vacía da una lista vacía', () => {
  expect(ordenarMateriales([])).toEqual([])
})
it('la misma combinación en distinto orden da el mismo resultado', () => {
  const a = ordenarMateriales(['tabla', 'paracaidas', 'aletas'])
  const b = ordenarMateriales(['aletas', 'tabla', 'paracaidas'])
  expect(a).toEqual(b)
})
it('no modifica la lista original', () => {
  const original: Material[] = ['tabla', 'aletas']
  ordenarMateriales(original)
  expect(original).toEqual(['tabla', 'aletas'])
})

// ---- Reglas de material según el tipo de trabajo ----
// estaBloqueado(tipo, material): true si ese material NO se puede elegir
// esObligatorio(tipo, material): true si ese material tiene que estar elegido

// Completo: bloqueados tabla, pull_buoy y liga
it('completo: tabla, pull_buoy y liga están bloqueados', () => {
  expect(estaBloqueado('completo', 'tabla')).toBe(true)
  expect(estaBloqueado('completo', 'pull_buoy')).toBe(true)
  expect(estaBloqueado('completo', 'liga')).toBe(true)
})
it('completo: ninguno, aletas, manoplas, snorkel y paracaidas están libres', () => {
  expect(estaBloqueado('completo', 'ninguno')).toBe(false)
  expect(estaBloqueado('completo', 'aletas')).toBe(false)
  expect(estaBloqueado('completo', 'manoplas')).toBe(false)
  expect(estaBloqueado('completo', 'snorkel')).toBe(false)
  expect(estaBloqueado('completo', 'paracaidas')).toBe(false)
})
it('completo: ningún material es obligatorio', () => {
  expect(esObligatorio('completo', 'ninguno')).toBe(false)
  expect(esObligatorio('completo', 'aletas')).toBe(false)
  expect(esObligatorio('completo', 'pull_buoy')).toBe(false)
})

// Brazada: bloqueados ninguno, aletas y tabla. Obligatorio pull_buoy
it('brazada: ninguno, aletas y tabla están bloqueados', () => {
  expect(estaBloqueado('brazada', 'ninguno')).toBe(true)
  expect(estaBloqueado('brazada', 'aletas')).toBe(true)
  expect(estaBloqueado('brazada', 'tabla')).toBe(true)
})
it('brazada: pull_buoy, manoplas, snorkel, paracaidas y liga están libres', () => {
  expect(estaBloqueado('brazada', 'pull_buoy')).toBe(false)
  expect(estaBloqueado('brazada', 'manoplas')).toBe(false)
  expect(estaBloqueado('brazada', 'snorkel')).toBe(false)
  expect(estaBloqueado('brazada', 'paracaidas')).toBe(false)
  expect(estaBloqueado('brazada', 'liga')).toBe(false)
})
it('brazada: pull_buoy es obligatorio y los demás no', () => {
  expect(esObligatorio('brazada', 'pull_buoy')).toBe(true)
  expect(esObligatorio('brazada', 'manoplas')).toBe(false)
  expect(esObligatorio('brazada', 'liga')).toBe(false)
})

// Patada: bloqueados ninguno, pull_buoy, liga y manoplas. Obligatorio tabla
it('patada: ninguno, pull_buoy, liga, manoplas y snorkel están bloqueados', () => {
  expect(estaBloqueado('patada', 'ninguno')).toBe(true)
  expect(estaBloqueado('patada', 'pull_buoy')).toBe(true)
  expect(estaBloqueado('patada', 'liga')).toBe(true)
  expect(estaBloqueado('patada', 'manoplas')).toBe(true)
  expect(estaBloqueado('patada', 'snorkel')).toBe(true)
})
it('patada: tabla, aletas y paracaidas están libres', () => {
  expect(estaBloqueado('patada', 'tabla')).toBe(false)
  expect(estaBloqueado('patada', 'aletas')).toBe(false)
  expect(estaBloqueado('patada', 'paracaidas')).toBe(false)
})
it('patada: tabla es obligatoria y los demás no', () => {
  expect(esObligatorio('patada', 'tabla')).toBe(true)
  expect(esObligatorio('patada', 'aletas')).toBe(false)
  expect(esObligatorio('patada', 'snorkel')).toBe(false)
})
