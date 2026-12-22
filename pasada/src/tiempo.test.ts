import { it, expect } from 'vitest'
import { textoACentesimas } from './tiempo.ts'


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
