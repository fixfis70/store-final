"use client";

import {Bar, BarChart} from "recharts"
import {Card, CardHeader} from "@/components/ui/card";
import {type ChartConfig} from "@/components/ui/chart"
import {ChartContainer} from "@/components/ui/chart";
import {ChartTooltip, ChartTooltipContent} from "@/components/ui/chart"
import {Bubble, BubbleContent} from "@/components/ui/bubble";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Textarea} from "@/components/ui/textarea";
import {useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import {playVoice} from "@/lib/client/voiceLib";

const chartData = [
    {month: "January", desktop: 186, mobile: 80},
    {month: "February", desktop: 305, mobile: 200},
    {month: "March", desktop: 237, mobile: 120},
    {month: "April", desktop: 73, mobile: 190},
    {month: "May", desktop: 209, mobile: 130},
    {month: "June", desktop: 214, mobile: 140},
]

const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "#2563eb",
    },
    mobile: {
        label: "Mobile",
        color: "#60a5fa",
    },
} satisfies ChartConfig

interface ChatBubble {
    content: string,
    fromClient: boolean
}

const bubblesDataInit: ChatBubble[] = [
    {content: "Hola, bienvenido", fromClient: false}
]

const items = [
    {label: "Estado de Animo", value: "animo"},
    {label: "Chatbot", value: "chatbot"}
]


export default function Page() {

    const [mode, setMode] = useState<string | null>(null)
    const [bubbles, setBubbles] = useState<ChatBubble[]>(bubblesDataInit)
    const [waitingResponse, setWaitingResponse] = useState(false)
    const [prompt, setPrompt] = useState("")

    async function enviarPrompt() {
        const texto = prompt.trim()
        console.log(texto)

        if (!mode || waitingResponse || !texto) return

        setPrompt("")
        setBubbles((prev) => [...prev, {content: texto, fromClient: true}])
        setWaitingResponse(true)

        try {
            const rp = await fetch("/api/ai", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({question: texto, mode})
            })
            if (!rp.ok) {
                console.error("Error al consultar /api/ai:", rp.status)
                return
            }
            const json = await rp.json()
            setBubbles((prev) => [...prev, {content: json.text, fromClient: false}])

            void playVoice(json.text)
        } catch (error) {
            console.error(error)
        } finally {
            setWaitingResponse(false)
        }
    }


    return (
        <Card className="size-full min-h-0 p-4">
            <CardHeader>
                <div className="w-full justify-between flex flex-row">
                    <div className="text-2xl font-bold">
                        Chat
                    </div>
                    <div>
                        <SelectModos
                            value={mode}
                            setter={setMode}
                        />
                    </div>
                </div>
            </CardHeader>

            <Card className="min-h-0 flex-1 py-0 pt-4">
                <ScrollArea className="min-h-0 flex-1 w-full px-4">
                    {/*Chat AI*/}
                    <div className="flex w-full flex-col gap-8">
                        {bubbles.map((b, key) => {
                            const aling = b.fromClient ? "end" : "start"
                            const color = b.fromClient ? "default" : "muted"
                            return (
                                <Bubble key={key} align={aling} variant={color}>
                                    <BubbleContent>{b.content}</BubbleContent>
                                </Bubble>
                            )
                        })}
                        {waitingResponse && (
                            <WatingMsg/>
                        )}
                    </div>
                </ScrollArea>

                {/*Msg*/}
                <div className="w-full h-20 shrink-0 px-4">
                    <Textarea
                        disabled={waitingResponse}
                        value={prompt}
                        onChange={(e) => {
                            setPrompt(e.target.value)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault()
                                void enviarPrompt()
                            }
                        }}
                        className="h-full field-sizing-fixed"
                        placeholder="Escribe tu prompt..."
                    />
                </div>
            </Card>
        </Card>
    )
}

function WatingMsg() {
    return (
        <div className="flex w-full max-w-xs flex-col gap-2 border p-4 rounded-2xl">
            <Skeleton className="h-4 w-full"/>
            <Skeleton className="h-4 w-3/4"/>
        </div>
    )
}

function ChartExample() {
    return (
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
                <ChartTooltip content={<ChartTooltipContent/>}/>
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4}/>
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4}/>
            </BarChart>
        </ChartContainer>
    )
}

function SelectModos({value, setter}: { value: string | null, setter: (value: string | null) => void }) {
    return (
        <Select value={value} onValueChange={setter}>
            <SelectTrigger className="w-full max-w-48">
                <SelectValue placeholder="Selecciona un modo"/>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Modos</SelectLabel>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}