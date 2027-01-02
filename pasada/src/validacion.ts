// Revisiones del formulario de acceso. Cada función devuelve el mensaje de error
// (para mostrarle al usuario) o null si está todo bien.

export const MIN_CONTRASENA = 6 // es el mínimo que pide Supabase

export function errorNombre(nombre: string): string | null {
  return nombre.trim() === "" ? "Escribí tu nombre." : null
}

export function errorEmail(email: string): string | null {
  // algo@algo.algo, sin espacios
  const tieneForma = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  return tieneForma ? null : "El email no parece válido. Ejemplo: nombre@correo.com"
}

export function errorContrasena(contrasena: string): string | null {
  return contrasena.length >= MIN_CONTRASENA
    ? null
    : `La contraseña tiene que tener al menos ${MIN_CONTRASENA} caracteres.`
}
