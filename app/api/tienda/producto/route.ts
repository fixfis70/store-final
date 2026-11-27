import { NextRequest, NextResponse } from "next/server";
import {productoService} from "@/app/api/tienda/producto/service";


export async function GET(req: NextRequest){

    const q = req.nextUrl.searchParams.get("q");
    const MIN = req.nextUrl.searchParams.get("min");
    const MAX = req.nextUrl.searchParams.get("max");

    if (q) return NextResponse.json(await productoService.buscar(q))

    if (MIN && MAX) return NextResponse.json(await productoService.buscarPorRangoPrecio(parseFloat(MIN),parseFloat(MAX)))

    const l = await productoService.buscarTodos()

    return NextResponse.json(l)
}