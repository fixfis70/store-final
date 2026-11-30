export interface ReniecData {
    dni: string
    nombreCompleto: string
    sexo: string
}
const reniecUrl= process.env.RENIEC_URI

export async function consultarDatosReniec(dni:string){

    if (dni.length!=8)  return null

    const data = await fetch(`${reniecUrl}${dni}`)

    const json : ReniecData = await data.json()

    return json
}