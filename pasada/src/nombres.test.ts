import { it, expect } from 'vitest'
import { NOMBRE_MATERIAL, primeraMayuscula, fechaParaMostrar } from './nombres'

it('los materiales se muestran con tilde y espacio', () => {
  expect(NOMBRE_MATERIAL.paracaidas).toBe('Paracaídas')
  expect(NOMBRE_MATERIAL.pull_buoy).toBe('Pull buoy')
})
it('pone la primera letra en mayúscula', () => {
  expect(primeraMayuscula('crol')).toBe('Crol')
  expect(primeraMayuscula('')).toBe('')
})
it('la fecha se muestra día/mes/año', () => {
  expect(fechaParaMostrar('2027-01-05')).toBe('05/01/2027')
})
it('una fecha con otro formato se deja como está', () => {
  expect(fechaParaMostrar('')).toBe('')
  expect(fechaParaMostrar('hoy')).toBe('hoy')
})
