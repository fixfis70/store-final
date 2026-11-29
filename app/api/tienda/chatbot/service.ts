import {type ResponseInput, type Tool} from "openai/resources/responses/responses";
import {productoService} from "@/app/api/tienda/producto/service";

const productTools: Tool[] = [
    {
        type: "function",
        name: "buscar",
        description: "Busca productos por palabras clave en la marca, modelo, categoria o descripcion. Devuelve los productos que coincidan con todos los terminos indicados.",
        parameters: {
            type: "object",
            properties: {
                querry: {
                    type: "string",
                    description: "Texto de busqueda con una o varias palabras clave, por ejemplo: 'laptop hp'."
                }
            },
            required: ["querry"],
            additionalProperties: false
        },
        strict: true
    },
    {
        type: "function",
        name: "buscarPorRangoPrecio",
        description: "Busca productos cuyo precio este dentro de un rango, incluyendo ambos extremos.",
        parameters: {
            type: "object",
            properties: {
                querry: {
                    type: "string",
                    description: "Texto de busqueda con una o varias palabras clave, por ejemplo: 'laptop hp'."
                },
                min: {
                    type: "number",
                    description: "Precio minimo del rango."
                },
                max: {
                    type: "number",
                    description: "Precio maximo del rango."
                }
            },
            required: ["querry","min", "max"],
            additionalProperties: false
        },
        strict: true
    },
    {
        type: "function",
        name: "obtenerDatosTecnicos",
        description: "Obtiene los datos tecnicos de un producto a partir de su id, incluyendo sus especificaciones. Devuelve null si el producto no existe.",
        parameters: {
            type: "object",
            properties: {
                id: {
                    type: "number",
                    description: "Identificador del producto."
                }
            },
            required: ["id"],
            additionalProperties: false
        },
        strict: true
    }
]

export const tools= [
    ...productTools
]
type ToolHandler = (args: any) => Promise<any>

export const toolsFunctions: Record<string, ToolHandler> = {
    buscar: ({querry}) => productoService.buscar(querry),
    buscarPorRangoPrecio: ({querry,min, max}) => productoService.buscarPorRangoPrecio(querry,min, max),
    obtenerDatosTecnicos: ({id}) => productoService.obtenerDatosTecnicos(id),
}