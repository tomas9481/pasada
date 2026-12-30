import type { Material,TipoDeTrabajo } from './tipos'

//record= diccionario 
//en español: bloqeados es un diccionario que que tiene como valor material(pueden ser mas de uno por eso []) y como clave el tipo de trabajo
const BLOQUEADOS: Record <TipoDeTrabajo, Material[]> = {
  completo: ["liga","pull_buoy",'tabla'] ,
  brazada: ["tabla",'ninguno', "aletas"], 
  patada: ["liga","manoplas","snorkel","pull_buoy","ninguno"]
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
