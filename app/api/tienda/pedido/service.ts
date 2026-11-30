import {Producto, reparar} from "@/app/api/tienda/producto/service";
import {prisma} from "@/lib/prisma";

export interface Pedido {
    id: number;
    dniCliente: string;
    fechaHora: Date;
    cantidad: number;
    idProducto: number;

    producto: Producto;
}

class PedidoService implements ServiceModel<Pedido> {

    async buscar(querry: string): Promise<Pedido[]> {
        //dni de la persona debe ser 'el querry'

        const filas = await prisma.pedido.findMany({
            include: {
                producto: true
            },
            where: {
                dniCliente: {
                    equals: querry
                }
            }
        })

        return filas.map(f => ({
            ...f,
            producto: reparar(f.producto)
        }))


    }

    async buscarTodos(): Promise<Pedido[]> {
        const filas = await prisma.pedido.findMany({
            include: {
                producto: true
            }
        })
        return filas.map(f => ({
            ...f,
            producto: reparar(f.producto)
        }))
    }



    async crearUno(idProducto: number, dniCliente: string, cantidad: number) {
        if (dniCliente.length !== 8) return null
        if (cantidad < 1) return null

        const existProduct = await prisma.producto.findUnique({
            where: {
                id: idProducto
            },
            select: {
                id: true
            }
        })

        if (!existProduct) return null


        const pedido = await prisma.pedido.create({
            data: {
                dniCliente: dniCliente,
                idProducto: idProducto,
                cantidad: cantidad,
                fechaHora: new Date()
            }
        }) as Pedido;

        return pedido
    }
}

export const pedidosService = new PedidoService()