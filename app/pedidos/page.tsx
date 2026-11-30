"use client"

import {IconEye} from "@tabler/icons-react"

import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card"

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {useEffect, useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Pedido} from "@/app/api/tienda/pedido/service";


export default function TablasPage() {
    const [dataSetPedidos, setDataSetPedidos] = useState<Pedido[]>()

    useEffect(() => {
        fetch('/api/tienda/pedido')
            .then(r => r.json())
            .then(j => setDataSetPedidos(j))
    }, []);

    return (
        <div className={"flex size-full min-h-0 flex-col overflow-hidden gap-4"}>
            <ScrollArea className="min-h-0 w-full flex-1 px-4">
                <Tabla
                    data={dataSetPedidos}
                />
            </ScrollArea>
        </div>
    )
}

function Tabla({data}: { data?: Pedido[] }) {

    if (!data) {
        return (
            <div className="flex w-full flex-col gap-2 p-4">
                <SkeletonList/>
            </div>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Dni</TableHead>
                    <TableHead>Dia</TableHead>
                    <TableHead>Producto</TableHead>
                    <TableHead>Cantidad</TableHead>
                    <TableHead>Total</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((p, key) => (
                    <TableRow key={key}>
                        <TableCell>{p.id}</TableCell>
                        <TableCell>{p.fechaHora.toString()}</TableCell>
                        <TableCell>{p.dniCliente}</TableCell>
                        <TableCell>{p.producto.modelo}</TableCell>
                        <TableCell>{p.cantidad}</TableCell>
                        <TableCell>{(p.producto.precio*p.cantidad)}</TableCell>

                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

function SkeletonList() {
    return (
        <>
            {[...Array(10)].map((_, i) => (
                <div key={i} className="flex flex-row gap-2">
                    <Skeleton className="flex h-8 grow"/>
                    <Skeleton className="flex h-8 grow"/>
                </div>
            ))}
        </>
    );
}
