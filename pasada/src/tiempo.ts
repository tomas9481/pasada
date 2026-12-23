export function textoACentesimas(tiempo: string): number | null { 

    const tiempo_str = tiempo  
    //declarar las variables afuera con let porque despues cambian su valor
    let minutos_entero = 0
    let resto = ""

    if (tiempo_str.includes(":")){
        const minutos= tiempo_str.split(":")
        minutos_entero= Number(minutos[0]) 
        resto = minutos[1]}

    else{
        minutos_entero= 0 
        resto = tiempo_str}
    
    const partes = resto.split(".") 
    const segundos = Number(partes[0]) 
    const centesimas = String(partes[1]).padEnd(2,"0")

    if (segundos >= 60){
        return null
    } 
    if (Number.isNaN(minutos_entero) || Number.isNaN(segundos) || Number.isNaN(centesimas)){
        return null
    } 
    //en texto porque centesimas tranforma "undefined"(que es el resultado del split ya que no encontro un ":") en un string
    if(centesimas=== "undefined"){
        return null
    }
    const total= minutos_entero*6000 + segundos *100 + Number(centesimas) 

    return total

} 

export function centesimasATexto(total:number): string| null{
    
    if (total < 0) {
    return null
  }

  const minutos = Math.floor(total/6000)
  const resto = total% 6000
  const segundos = Math.floor(resto/100)
  const centesimas = resto%100 
  const segundos_string = String(segundos).padStart(2, "0") 
  const centesimas_string= String(centesimas).padStart(2, "0")

  return `${minutos}:${segundos_string}.${centesimas_string}` }

//}
  //return `${minutos}:${???}.${???}`

    
//} 

// const minutos = ???
//   const resto = ???
//   const segundos = ???
//   const centesimas = ??? 



//   const tiempo= centesimas
//     let minutos = 0
//     let resto = 0
//     let segundos = 0
//     let cente = 0

//     //minutos 
//     if (tiempo> 6000){
//         minutos= Math.floor(tiempo/6000) 
//         resto = tiempo %6000 
//         return resto ;minutos
//     } 
    
//     //segundos y centesimas
//     if( resto > 100 || tiempo>100){ 
//         segundos=Math.floor(resto/100) 
//         resto= resto%100 
//         cente = resto 
//         return segundos ; cente
//     }  

//     else{
//         return null
//     }