import {Producto} from "@/app/api/tienda/producto/service";

export interface Consultado {
    id: number;
    fechaHora: Date;
    idProducto: number;

    producto: Producto;
}