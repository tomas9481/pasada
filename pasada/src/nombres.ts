import type { Material } from './tipos'

// Cómo se escribe cada material en pantalla (el valor guardado no tiene tildes ni espacios)
export const NOMBRE_MATERIAL: Record<Material, string> = {
  aletas: "Aletas",
  manoplas: "Manoplas",
  snorkel: "Snorkel",
  paracaidas: "Paracaídas",
  pull_buoy: "Pull buoy",
  tabla: "Tabla",
  liga: "Liga",
}

export function primeraMayuscula(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// "2027-01-05" a "05/01/2027", como se escribe la fecha en Argentina
export function fechaParaMostrar(fecha: string): string {
  const partes = fecha.split("-")
  if (partes.length !== 3) {
    return fecha
  }
  const [anio, mes, dia] = partes
  return `${dia}/${mes}/${anio}`
}
