export type Estilo = "crol"|"espalda" | "pecho" | "mariposa" | "combinado" 
export type TipoDeTrabajo = "completo" | "brazada" | "patada" 
export type Material = "aletas" | "manoplas" | "snorkel" |"paracaidas" | "pull_buoy" | "tabla" | "liga" 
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
 fecha: string          // "AAAA-MM-DD", en hora local
 comentarios: string    // texto libre, "" si no escribió nada
 // tiempos ACUMULADOS en centésimas, en orden. null = casillero que quedó vacío.
 // Lista vacía = no se anotaron parciales.
 parciales: (number | null)[]
}



