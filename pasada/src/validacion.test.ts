import { it, expect } from 'vitest'
import { errorNombre, errorEmail, errorContrasena } from './validacion'

it('el nombre no puede estar vacío ni ser solo espacios', () => {
  expect(errorNombre("")).not.toBeNull()
  expect(errorNombre("   ")).not.toBeNull()
  expect(errorNombre("Nadador Prueba")).toBeNull()
})
it('acepta emails con forma válida', () => {
  expect(errorEmail("nadador.prueba@example.com")).toBeNull()
  expect(errorEmail(" nadador@example.com ")).toBeNull()
})
it('rechaza emails sin arroba, sin punto o con espacios', () => {
  expect(errorEmail("")).not.toBeNull()
  expect(errorEmail("nadador")).not.toBeNull()
  expect(errorEmail("nadador@example")).not.toBeNull()
  expect(errorEmail("nada dor@example.com")).not.toBeNull()
})
it('la contraseña pide 6 caracteres como mínimo', () => {
  expect(errorContrasena("12345")).not.toBeNull()
  expect(errorContrasena("123456")).toBeNull()
})
