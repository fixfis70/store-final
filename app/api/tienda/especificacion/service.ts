import {Producto} from "@/app/api/tienda/producto/service";

export interface Especificacion {
    id: number;
    especificacion: string;
    valor: string;
    idProducto: number;

    producto: Producto;
}