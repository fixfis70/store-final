import {Producto, reparar} from "@/app/api/tienda/producto/service";
import {prisma} from "@/lib/prisma";

export interface Consultado {
    id: number;
    fechaHora: Date;
    idProducto: number;

    producto: Producto;
}

const repararConsultado = (f: any): Consultado => ({
    ...f,
    producto: reparar(f.producto)
})

class ConsultadoService implements ServiceModel<Consultado> {

    async buscar(querry: string): Promise<Consultado[]> {
        const filas = await prisma.consultado.findMany({
            include: {
                producto: true
            },
            where: {
                producto: {
                    OR: [
                        {marca: {contains: querry}},
                        {modelo: {contains: querry}},
                        {categoria: {contains: querry}},
                        {descripcion: {contains: querry}},
                    ]
                }
            },
            orderBy: {
                fechaHora: "desc"
            }
        })

        return filas.map(repararConsultado)
    }

    async buscarTodos(): Promise<Consultado[]> {
        const filas = await prisma.consultado.findMany({
            include: {
                producto: true
            },
            orderBy: {
                fechaHora: "desc"
            }
        })

        return filas.map(repararConsultado)
    }
}

export const consultadoService = new ConsultadoService()
