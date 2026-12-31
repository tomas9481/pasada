import type { Material,TipoDeTrabajo } from './tipos'

//record= diccionario 
//en español: bloqeados es un diccionario que que tiene como valor material(pueden ser mas de uno por eso []) y como clave el tipo de trabajo
const BLOQUEADOS: Record <TipoDeTrabajo, Material[]> = {
  completo: ["liga","pull_buoy",'tabla'] ,
  brazada: ["tabla", "aletas"], 
  patada: ["liga","manoplas","snorkel","pull_buoy"]
}  

const OBLIGATORIO: Record <TipoDeTrabajo, Material[]> = {
  completo: [], 
  brazada: ["pull_buoy"] ,
  patada: ["tabla"]
} 
  

// Devuelve los materiales ordenados alfabéticamente, así dos combinaciones
// iguales quedan escritas igual sin importar el orden en que se eligieron. 

export function estaBloqueado(tipo: TipoDeTrabajo, material: Material): boolean{
  return BLOQUEADOS[tipo].includes(material)
}
export function esObligatorio(tipo: TipoDeTrabajo, material: Material): boolean{
  return OBLIGATORIO[tipo].includes(material)
}

export function ordenarMateriales(materiales: Material[]): Material[] {
  // [...materiales] hace una copia: .sort() modifica la lista que recibe
  // y no queremos tocar la del usuario. 
  return [...materiales].sort()
}

// Deja la selección de materiales válida para el tipo de trabajo:
// 1) saca los bloqueados  2) agrega los obligatorios  3) la devuelve ordenada.
// Sin material = lista vacía (solo puede pasar en "completo").
export function ajustarMateriales(
  tipo: TipoDeTrabajo,
  elegidos: Material[],
): Material[] {
  // filter crea una lista nueva: no toca la que recibe 
  // recorre elegidos y ejecuta lo que esta despues de la =>. luego filtra lo que dan True(estaBloqueado devuelve un bool) 
  //
  const permitidos = elegidos.filter((m) => !estaBloqueado(tipo, m))
  // Set no admite repetidos: si la tabla ya estaba, no se duplica
  const sinRepetir = new Set([...permitidos, ...OBLIGATORIO[tipo]]) 
  // lo ordena 
  return ordenarMateriales([...sinRepetir])
}

// Agrega el material si no estaba elegido, o lo saca si ya estaba.
// Un bloqueado se ignora y un obligatorio no se puede sacar.
// Siempre devuelve una lista nueva y ordenada.
export function alternarMaterial(
  tipo: TipoDeTrabajo,
  elegidos: Material[],
  material: Material,
): Material[] {
  // 1. bloqueado: se ignora
  if (estaBloqueado(tipo, material)) {
    return ordenarMateriales(elegidos)
  }

  // 2. ya estaba elegido
  if (elegidos.includes(material)) {
    // 2a. obligatorio: no se puede sacar
    if (esObligatorio(tipo, material)) {
      return ordenarMateriales(elegidos)
    }
    // 2b. se saca: nos quedamos con todos los que NO son este
    return ordenarMateriales(elegidos.filter((m) => m !== material))
  }

  // 3. no estaba: se agrega
  return ordenarMateriales([...elegidos, material])
}