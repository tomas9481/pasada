import { it, expect } from 'vitest'
import {
  ordenarMateriales,
  estaBloqueado,
  esObligatorio,
  ajustarMateriales,
  alternarMaterial,
} from './materiales'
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
it('completo: aletas, manoplas, snorkel y paracaidas están libres', () => {
  expect(estaBloqueado('completo', 'aletas')).toBe(false)
  expect(estaBloqueado('completo', 'manoplas')).toBe(false)
  expect(estaBloqueado('completo', 'snorkel')).toBe(false)
  expect(estaBloqueado('completo', 'paracaidas')).toBe(false)
})
it('completo: ningún material es obligatorio', () => {
  expect(esObligatorio('completo', 'aletas')).toBe(false)
  expect(esObligatorio('completo', 'pull_buoy')).toBe(false)
})

// Brazada: bloqueados ninguno, aletas y tabla. Obligatorio pull_buoy
it('brazada: aletas y tabla están bloqueados', () => {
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
it('patada: pull_buoy, liga, manoplas y snorkel están bloqueados', () => {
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

// ---- ajustarMateriales(tipo, elegidos) ----
// 1) saca los bloqueados  2) agrega los obligatorios  3) devuelve ordenado
// Sin material = lista vacía [] (solo posible en completo)

it('completo sin nada elegido queda vacío (sin material)', () => {
  expect(ajustarMateriales('completo', [])).toEqual([])
})
it('completo con aletas queda igual', () => {
  expect(ajustarMateriales('completo', ['aletas'])).toEqual(['aletas'])
})
it('completo saca los bloqueados: tabla y aletas dan aletas', () => {
  expect(ajustarMateriales('completo', ['tabla', 'aletas'])).toEqual(['aletas'])
})
it('patada vacía agrega la obligatoria: tabla', () => {
  expect(ajustarMateriales('patada', [])).toEqual(['tabla'])
})
it('patada saca manoplas y agrega tabla: da aletas y tabla', () => {
  expect(ajustarMateriales('patada', ['manoplas', 'aletas'])).toEqual(['aletas', 'tabla'])
})
it('patada no repite la tabla si ya estaba', () => {
  expect(ajustarMateriales('patada', ['tabla'])).toEqual(['tabla'])
})
it('brazada vacía agrega pull_buoy', () => {
  expect(ajustarMateriales('brazada', [])).toEqual(['pull_buoy'])
})
it('brazada saca tabla y aletas, y deja manoplas con pull_buoy', () => {
  expect(ajustarMateriales('brazada', ['tabla', 'aletas', 'manoplas'])).toEqual(['manoplas', 'pull_buoy'])
})
it('el resultado sale ordenado alfabéticamente', () => {
  expect(ajustarMateriales('brazada', ['snorkel', 'manoplas'])).toEqual(['manoplas', 'pull_buoy', 'snorkel'])
})
it('no modifica la lista original', () => {
  const original: Material[] = ['manoplas', 'aletas']
  ajustarMateriales('patada', original)
  expect(original).toEqual(['manoplas', 'aletas'])
})

// ---- alternarMaterial(tipo, elegidos, material) ----
// Si estaba elegido lo saca, si no estaba lo agrega (siempre ordenado).
// Un material bloqueado se ignora, y uno obligatorio no se puede sacar.

it('agrega un material libre a una lista vacía', () => {
  expect(alternarMaterial('completo', [], 'aletas')).toEqual(['aletas'])
})
it('agrega un material y deja la lista ordenada', () => {
  expect(alternarMaterial('completo', ['manoplas'], 'aletas')).toEqual(['aletas', 'manoplas'])
})
it('saca un material que ya estaba elegido', () => {
  expect(alternarMaterial('completo', ['aletas', 'manoplas'], 'aletas')).toEqual(['manoplas'])
})
it('sacar el único material deja la lista vacía (sin material)', () => {
  expect(alternarMaterial('completo', ['aletas'], 'aletas')).toEqual([])
})
it('ignora un material bloqueado: completo con tabla', () => {
  expect(alternarMaterial('completo', [], 'tabla')).toEqual([])
})
it('ignora un material bloqueado y conserva lo que había: patada con manoplas', () => {
  expect(alternarMaterial('patada', ['tabla'], 'manoplas')).toEqual(['tabla'])
})
it('no deja sacar un obligatorio: patada con tabla', () => {
  expect(alternarMaterial('patada', ['tabla'], 'tabla')).toEqual(['tabla'])
})
it('brazada: agrega snorkel junto al pull_buoy obligatorio', () => {
  expect(alternarMaterial('brazada', ['pull_buoy'], 'snorkel')).toEqual(['pull_buoy', 'snorkel'])
})
it('brazada: saca el snorkel y queda el pull_buoy', () => {
  expect(alternarMaterial('brazada', ['pull_buoy', 'snorkel'], 'snorkel')).toEqual(['pull_buoy'])
})
it('alternarMaterial no modifica la lista original', () => {
  const original: Material[] = ['manoplas']
  alternarMaterial('completo', original, 'aletas')
  expect(original).toEqual(['manoplas'])
})
