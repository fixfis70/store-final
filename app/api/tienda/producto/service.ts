//metodos comunes
// [buscar] [buscar todos]
//metodos especificos
// [buscar por rango de precios]
//

import {Especificacion} from "@/app/api/tienda/especificacion/service";
import {Consultado} from "@/app/api/tienda/consultado/service";
import {Pedido} from "@/app/api/tienda/pedido/service";
import {prisma} from "@/lib/prisma";
import {Tool} from "openai/resources/responses/responses";

export interface Producto {
    id: number;
    categoria: string;
    marca: string;
    modelo: string;
    descripcion: string;
    garantia: string;
    stock: number;
    fotografia?: string | null;
    precio: number;

    especificaciones?: Especificacion[];
    consultados?: Consultado[];
    pedidos?: Pedido[];
}

export const reparar = (f: any) => ({
    ...f,
    precio: f.precio.toNumber()
})

class ProductoService implements ServiceModel<Producto> {

    async buscar(querry: string): Promise<Producto[]> {
        const keyWords: string[] = querry
            .trim()
            .split(" ")
            .filter(s => Boolean(s))

        const filas = await prisma.producto.findMany({
            select: {
                id: true,
                marca: true,
                modelo: true,
                precio: true,
                descripcion: true,
            },

            where: {
                AND: keyWords.map(k => ({
                    OR: [
                        {marca: {contains: k}},
                        {modelo: {contains: k}},
                        {categoria: {contains: k}},
                        {descripcion: {contains: k}},
                    ]
                }))
            }
        })

        return filas.map(reparar)
    }

    async buscarTodos(): Promise<Producto[]> {
        const filas = await prisma.producto.findMany({
            include: {
                especificaciones: true
            },
            where: {
                stock: {
                    gt: 0
                }
            }
        });
        return filas.map(reparar)
    }

    async buscarPorRangoPrecio(querry: string, min: number, max: number): Promise<Producto[]> {
        const keyWords: string[] = querry
            .trim()
            .split(" ")
            .filter(s => Boolean(s))

        const filas = await prisma.producto.findMany({
            select: {
                id: true,
                marca: true,
                modelo: true,
                precio: true,
                descripcion: true,
            },

            where: {
                precio: {
                    gte: min,
                    lte: max
                },
                AND: keyWords.map(k => ({
                    OR: [
                        {marca: {contains: k}},
                        {modelo: {contains: k}},
                        {categoria: {contains: k}},
                        {descripcion: {contains: k}},
                    ]
                }))
            }
        })

        return filas.map(reparar)
    }

    // Aqui hacemos un insert a la tabla consultas
    async obtenerDatosTecnicos(id: number): Promise<Producto | null> {
        const producto = await prisma.producto.findFirst({
            include: {
                especificaciones: true
            },
            where: {
                id: {
                    equals: id
                }
            }
        })

        if (producto) {
            try {
                await prisma.consultado.create({
                    data: {
                        idProducto: id,
                        fechaHora: new Date()
                    }
                })
            } catch (e) {
                console.error("No se pudo registrar el consultado", e)
            }
        }

        return producto ? reparar(producto) : null
    }
}

export const productoService = new ProductoService()

