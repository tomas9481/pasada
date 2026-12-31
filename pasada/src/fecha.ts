// Devuelve la fecha como texto "AAAA-MM-DD" usando la hora LOCAL de la persona.
// No usamos toISOString() porque da la fecha en UTC: en Argentina (UTC-3),
// después de las 21 hs ya daría el día siguiente.
export function fechaLocal(fecha: Date = new Date()): string {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, "0") // los meses van de 0 a 11
  const dia = String(fecha.getDate()).padStart(2, "0")
  return `${anio}-${mes}-${dia}`
}
