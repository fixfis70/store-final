//metodos comunes
// [buscar] [buscar todos]
//metodos especificos
// [buscar por rango de precios]
//

import {Especificacion} from "@/app/api/tienda/especificacion/service";
import {Consultado} from "@/app/api/tienda/consultado/service";
import {Pedido} from "@/app/api/tienda/pedido/service";
import {prisma} from "@/lib/prisma";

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

// Prisma devuelve `precio` como Decimal (decimal.js), pero la interfaz Producto lo expone como number
type ProductoFila = Awaited<ReturnType<typeof prisma.producto.findMany>>[number];

const aProducto = (fila: ProductoFila): Producto => ({
    ...fila,
    precio: fila.precio.toNumber(),
});

class ProductoService implements ServiceModel<Producto>{
    async buscar(querry: string): Promise<Producto[]> {
        const keyWords : string[] = querry
            .trim()
            .split(" ")
            .filter(s=>Boolean(s))

        const filas = await prisma.producto.findMany({
            where: {
                AND: keyWords.map(k=>({
                    OR : [
                        {marca: {contains:k}},
                        {modelo: {contains:k}},
                        {categoria: {contains:k}},
                        {descripcion: {contains:k}},
                    ]
                }))
            }
        })

        return filas.map(aProducto);
    }
    async buscarTodos(): Promise<Producto[]> {
        const filas = await prisma.producto.findMany();
        return filas.map(aProducto);
    }

    async buscarPorRangoPrecio(min: number, max: number): Promise<Producto[]>{
        const filas = await prisma.producto.findMany({
            where: {
                precio : {
                    gte : min,
                    lte : max
                }
            }
        })

        return filas.map(aProducto);
    }
}

export const productoService = new ProductoService()
