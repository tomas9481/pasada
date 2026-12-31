import { it, expect } from 'vitest'
import { fechaLocal } from './fecha'

// new Date(año, mes, día, hora, minuto) arma la fecha en hora LOCAL (el mes empieza en 0)
it('arma la fecha como AAAA-MM-DD', () => {
  expect(fechaLocal(new Date(2026, 11, 31))).toBe('2026-12-31')
})
it('rellena con cero el mes y el día', () => {
  expect(fechaLocal(new Date(2026, 0, 5))).toBe('2026-01-05')
})
it('de noche sigue siendo el mismo día (no pasa a UTC)', () => {
  expect(fechaLocal(new Date(2026, 11, 31, 23, 30))).toBe('2026-12-31')
})
it('de madrugada sigue siendo el mismo día', () => {
  expect(fechaLocal(new Date(2026, 0, 1, 0, 5))).toBe('2026-01-01')
})
it('sin argumentos devuelve una fecha con el formato correcto', () => {
  expect(fechaLocal()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
})
