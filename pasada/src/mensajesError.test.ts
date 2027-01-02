import { it, expect } from 'vitest'
import { traducirError } from './mensajesError'

it('traduce las credenciales incorrectas', () => {
  expect(traducirError("Invalid login credentials")).toContain("incorrectos")
})
it('avisa cuando el email ya está registrado', () => {
  expect(traducirError("User already registered")).toContain("ya tiene una cuenta")
})
it('avisa cuando la contraseña es corta', () => {
  expect(traducirError("Password should be at least 6 characters.")).toContain("corta")
})
it('avisa cuando no hay conexión', () => {
  expect(traducirError("Failed to fetch")).toContain("conectar")
})
it('un error desconocido da un mensaje general', () => {
  expect(traducirError("algo raro")).toContain("Algo salió mal")
})
