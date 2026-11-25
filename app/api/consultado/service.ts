import {Producto} from "@/app/api/producto/service";

export interface Consultado {
    id: number;
    fechaHora: Date;
    idProducto: number;

    producto: Producto;
}