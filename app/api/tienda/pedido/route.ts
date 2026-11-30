import { NextRequest, NextResponse } from "next/server";
import {pedidosService} from "@/app/api/tienda/pedido/service";


export async function GET(req: NextRequest){

    const l = await pedidosService.buscarTodos()

    return NextResponse.json(l)
}