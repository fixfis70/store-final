import {Producto} from "@/app/api/tienda/producto/service";

export interface Pedido {
    id: number;
    dniCliente: string;
    fechaHora: Date;
    cantidad: number;
    idProducto: number;

    producto: Producto;
}