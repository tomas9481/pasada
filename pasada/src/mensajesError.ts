// Supabase devuelve los errores en inglés. Acá se pasan a un mensaje que dice
// qué pasó y qué hacer. Lo que no se reconoce cae en un mensaje general.

export function traducirError(mensaje: string): string {
  const m = mensaje.toLowerCase()

  if (m.includes("invalid login credentials")) {
    return "Email o contraseña incorrectos. Revisalos e intentá de nuevo."
  }
  if (m.includes("already registered") || m.includes("already been registered")) {
    return "Ese email ya tiene una cuenta. Probá con Iniciar sesión."
  }
  if (m.includes("at least") && m.includes("characters")) {
    return "La contraseña es muy corta. Usá 6 caracteres o más."
  }
  if (m.includes("rate limit") || m.includes("too many")) {
    return "Hiciste muchos intentos seguidos. Esperá unos minutos y probá de nuevo."
  }
  if (m.includes("failed to fetch") || m.includes("network")) {
    return "No se pudo conectar. Revisá tu internet y probá de nuevo."
  }
  return "Algo salió mal. Probá de nuevo en un rato."
}
