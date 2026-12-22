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