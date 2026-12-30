export type Estilo = "crol"|"espalda" | "pecho" | "mariposa" | "combinado" 
export type TipoDeTrabajo = "completo" | "brazada" | "patada" 
export type Material = "ninguno" | "aletas" | "manoplas" | "snorkel" |"paracaidas" | "pull_buoy" | "tabla" | "liga" 
export type Pileta = 25 | 50    
export type Contexto = "entrenamiento" | "competencia"

// es una clase de python
export type Pasada ={
 estilo : Estilo 
 tipo: TipoDeTrabajo 
 pileta: Pileta 
 distanciaM : number
 // los [] son porque se puede elegir mas de una opcion
 materiales : Material[]
 tiempoCs : number | null
 contexto : Contexto
}



