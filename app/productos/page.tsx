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
import {ReactElement, useEffect, useState} from "react";
import {Producto} from "@/app/api/tienda/producto/service";
import {Skeleton} from "@/components/ui/skeleton";
import {Button} from "@/components/ui/button";
import {ScrollArea} from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";


export default function TablasPage() {
    const [datasetProductos, setDatasetProductos] = useState<Producto[]>()
    const [min, setMin] = useState(0.)
    const [max, setMax] = useState(99999.9)
    const [filter, setFilter] = useState("")
    useEffect(() => {
        fetch('/api/tienda/producto')
            .then(r => r.json())
            .then(j => setDatasetProductos(j))
    }, []);

    function updateTable(){
        fetch(`/api/tienda/producto/?q=${filter}&min=${min}&max=${max}`)
            .then(r=>r.json())
            .then(d=>setDatasetProductos(d))
    }

    return (
        <div className={"flex size-full min-h-0 flex-col overflow-hidden gap-4"}>
            <div className={"flex flex-row gap-4"}>
                <span className="text-[13px]">Filtrar</span>
                <Input
                    type={"text"}
                    value={filter}
                    onChange={e=>setFilter(e.target.value)}
                    placeholder={"Filtro..."}
                >
                </Input>
                <Button
                    onClick={()=>updateTable()}
                >
                    Filtrar!
                </Button>
            </div>
            <div className={"flex flex-row gap-4"}>
                <span className="text-[13px]">rango</span>
                <Input
                    type={"number"}
                    value={min}
                    onChange={e=>setMin(parseFloat(e.target.value))}
                    placeholder={"min"}
                >
                </Input>
                <Input
                    type={"number"}
                    value={max}
                    onChange={e=>setMax(parseFloat(e.target.value))}
                    placeholder={"max"}
                >
                </Input>
                <Button
                    onClick={()=>updateTable()}
                >
                    Rangear!
                </Button>
            </div>
            <ScrollArea className="min-h-0 w-full flex-1 px-4">
                <TablaProductos
                    data={datasetProductos}
                />
            </ScrollArea>
        </div>
    )
}

function TablaProductos({data}: { data?: Producto[] }) {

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
                    <TableHead>Categoria</TableHead>
                    <TableHead>Marca</TableHead>
                    <TableHead>Modelo</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Precio</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((p, key) => (
                    <TableRow key={key}>
                        <TableCell>{p.categoria}</TableCell>
                        <TableCell>{p.marca}</TableCell>
                        <TableCell>{p.modelo}</TableCell>
                        <TableCell>{p.stock}</TableCell>
                        <TableCell>{p.precio}</TableCell>
                        <TableCell>
                            <HoverCardDemo key={key} p={p} c={<Button> <IconEye stroke={2}/> </Button>}/>
                        </TableCell>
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
                    <Skeleton className="flex h-8 grow-3"/>
                    <Skeleton className="flex h-8 grow"/>
                    <Skeleton className="flex h-8 grow-2"/>
                </div>
            ))}
        </>
    );
}

export function HoverCardDemo({p, c}: { p: Producto, c: ReactElement }) {
    return (
        <HoverCard>
            <HoverCardTrigger delay={10} closeDelay={100} render={c}/>
            <HoverCardContent className="flex w-auto flex-col gap-0.5">
                <div className="font-semibold">Caracteristicas</div>

                <Table>
                    <TableBody>
                        {p.especificaciones?.map((e, key) => (
                            <TableRow key={key}>
                                <TableCell> {e.especificacion} </TableCell>
                                <TableCell> {e.valor} </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

            </HoverCardContent>
        </HoverCard>
    )
}