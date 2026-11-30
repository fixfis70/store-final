import {type ResponseInput, type Tool} from "openai/resources/responses/responses";
import {productoService} from "@/app/api/tienda/producto/service";
import {consultarDatosReniec} from "@/lib/reniec";
import {pedidosService} from "@/app/api/tienda/pedido/service";

const productTools: Tool[] = [
    {
        type: "function",
        name: "buscarProductos",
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
    },
    {
        type: "function",
        name: "buscarDniUsuario",
        description: "Obtienes Datos personales de usuario como nombre, sexo atravez del dni del usuario.",
        parameters: {
            type: "object",
            properties: {
                dni: {
                    type: "string",
                    description: "Dni del usuario, esto lo tienes que pedirselo al usuario"
                }
            },
            required: ["dni"],
            additionalProperties: false
        },
        strict: true
    }
]

const pedidoTools: Tool[] = [
    {
        type: "function",
        name: "buscarPedidos",
        description: "Busca los pedidos registrados de un cliente a partir de su dni. Devuelve los pedidos del cliente con el producto, la cantidad y la fecha.",
        parameters: {
            type: "object",
            properties: {
                querry: {
                    type: "string",
                    description: "Dni del cliente, debe tener 8 digitos, por ejemplo: '12345678'."
                }
            },
            required: ["querry"],
            additionalProperties: false
        },
        strict: true
    },
    {
        type: "function",
        name: "crearPedido",
        description: "Registra un pedido nuevo para un cliente. Devuelve null si el dni no tiene 8 digitos, si la cantidad es menor a 1 o si el producto no existe.",
        parameters: {
            type: "object",
            properties: {
                idProducto: {
                    type: "number",
                    description: "Identificador del producto que se quiere pedir."
                },
                dniCliente: {
                    type: "string",
                    description: "Dni del cliente, debe tener 8 digitos."
                },
                cantidad: {
                    type: "number",
                    description: "Cantidad de unidades del producto, debe ser mayor o igual a 1."
                }
            },
            required: ["idProducto", "dniCliente", "cantidad"],
            additionalProperties: false
        },
        strict: true
    }
]

export const tools= [
    ...productTools,
    ...pedidoTools
]
type ToolHandler = (args: any) => Promise<any>

export const toolsFunctions: Record<string, ToolHandler> = {
    buscarPedidos: ({querry}) => pedidosService.buscar(querry),
    crearPedido: ({idProducto, dniCliente, cantidad}) => pedidosService.crearUno(idProducto, dniCliente, cantidad),
    buscarDniUsuario: ({dni})=> consultarDatosReniec(dni),
    buscarProductos: ({querry}) => productoService.buscar(querry),
    buscarPorRangoPrecio: ({querry,min, max}) => productoService.buscarPorRangoPrecio(querry,min, max),
    obtenerDatosTecnicos: ({id}) => productoService.obtenerDatosTecnicos(id),
}