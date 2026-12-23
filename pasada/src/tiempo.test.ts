import { it, expect } from 'vitest'
import { textoACentesimas, centesimasATexto } from './tiempo.ts'


// it= es el nombre que se lee en frase
it('convierte 1:05.32 a 6532', () => {
  expect(textoACentesimas('1:05.32')).toBe(6532)
}) 
it('convierte 58.40 a 5840', () => {
  expect(textoACentesimas('58.40')).toBe(5840)
}) 
it('convierte 58.4 a 5840', () => {
  expect(textoACentesimas('58.4')).toBe(5840)
}) 
it('convierte 1:05.32 a 6540', () => {
  expect(textoACentesimas('1:05.40')).toBe(6540)
}) 
it('convierte  "" = null', () => {
  expect(textoACentesimas('""')).toBeNull()
}) 
it('convierte "abc= null"', () => {
  expect(textoACentesimas('"abc"')).toBeNull()
}) 
it('convierte 58= null', () => {
  expect(textoACentesimas('58')).toBeNull()
})  
it('convierte 1:70.20 = null', () => {
  expect(textoACentesimas('1:70.20')).toBeNull()
})

// ---- centesimasATexto: la inversa (número -> texto) ----

it('convierte 6532 a 1:05.32', () => {
  expect(centesimasATexto(6532)).toBe('1:05.32')
})
it('menos de un minuto lleva 0 de minutos: 5840 a 0:58.40', () => {
  expect(centesimasATexto(5840)).toBe('0:58.40')
})
it('las centésimas siempre llevan 2 dígitos: 6540 a 1:05.40', () => {
  expect(centesimasATexto(6540)).toBe('1:05.40')
})
it('los segundos siempre llevan 2 dígitos: 6005 a 1:00.05', () => {
  expect(centesimasATexto(6005)).toBe('1:00.05')
})
it('un minuto justo: 6000 a 1:00.00', () => {
  expect(centesimasATexto(6000)).toBe('1:00.00')
})
it('cero: 0 a 0:00.00', () => {
  expect(centesimasATexto(0)).toBe('0:00.00')
})
it('tiempos largos (1500 m): 93000 a 15:30.00', () => {
  expect(centesimasATexto(93000)).toBe('15:30.00')
})
it('un número negativo no es un tiempo: null', () => {
  expect(centesimasATexto(-1)).toBeNull()
})
it('ida y vuelta: texto -> número -> texto da lo mismo', () => {
  const numero = textoACentesimas('1:05.32')
  expect(numero).not.toBeNull()
  expect(centesimasATexto(numero as number)).toBe('1:05.32')
})
