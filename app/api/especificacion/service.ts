import {Producto} from "@/app/api/producto/service";

export interface Especificacion {
    id: number;
    especificacion: string;
    valor: string;
    idProducto: number;

    producto: Producto;
}