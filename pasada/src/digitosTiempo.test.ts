import { it, expect } from 'vitest'
import {
  digitosDesdeTexto,
  digitosATexto,
  digitosACentesimas,
  MAX_DIGITOS,
} from './digitosTiempo'

// ---- digitosDesdeTexto ----
it('deja solo los dígitos', () => {
  expect(digitosDesdeTexto('1:05.32')).toBe('10532')
})
it('sacar la última letra de 1:05.32 deja los dígitos 1053 (borrar)', () => {
  expect(digitosDesdeTexto('1:05.3')).toBe('1053')
})
it('agregar un dígito al final (escribir)', () => {
  expect(digitosDesdeTexto('1:05.327')).toBe('105327')
})
it('saca los ceros del principio', () => {
  expect(digitosDesdeTexto('0:00.05')).toBe('5')
  expect(digitosDesdeTexto('0:00.00')).toBe('')
})
it('ignora las letras', () => {
  expect(digitosDesdeTexto('abc')).toBe('')
  expect(digitosDesdeTexto('1a2b')).toBe('12')
})

// ---- digitosATexto ----
it('10532 es 1:05.32', () => {
  expect(digitosATexto('10532')).toBe('1:05.32')
})
it('5840 es 0:58.40', () => {
  expect(digitosATexto('5840')).toBe('0:58.40')
})
it('un solo dígito son centésimas: 5 es 0:00.05', () => {
  expect(digitosATexto('5')).toBe('0:00.05')
})
it('tres dígitos: 123 es 0:01.23', () => {
  expect(digitosATexto('123')).toBe('0:01.23')
})
it('un 1500 m: 153000 es 15:30.00', () => {
  expect(digitosATexto('153000')).toBe('15:30.00')
})
it('el máximo son 6 dígitos', () => {
  expect(MAX_DIGITOS).toBe(6)
})

// ---- digitosACentesimas ----
it('10532 son 6532 centésimas', () => {
  expect(digitosACentesimas('10532')).toBe(6532)
})
it('5840 son 5840 centésimas', () => {
  expect(digitosACentesimas('5840')).toBe(5840)
})
it('sin dígitos es null (no hay tiempo)', () => {
  expect(digitosACentesimas('')).toBeNull()
})
it('segundos de 60 para arriba es null: 6500 es 0:65.00', () => {
  expect(digitosACentesimas('6500')).toBeNull()
})
it('un 1500 m: 153000 son 93000 centésimas', () => {
  expect(digitosACentesimas('153000')).toBe(93000)
})
