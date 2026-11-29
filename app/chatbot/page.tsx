"use client";

import {Bar, BarChart} from "recharts"
import {Card, CardHeader} from "@/components/ui/card";
import {type ChartConfig} from "@/components/ui/chart"
import {ChartContainer} from "@/components/ui/chart";
import {ChartTooltip, ChartTooltipContent} from "@/components/ui/chart"
import {Bubble, BubbleContent} from "@/components/ui/bubble";
import {Markdown} from "@/components/ui/markdown";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Textarea} from "@/components/ui/textarea";
import {useRef, useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";
import {playVoice} from "@/lib/client/voiceLib";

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

    const [bubbles, setBubbles] = useState<ChatBubble[]>(bubblesDataInit)
    const [waitingResponse, setWaitingResponse] = useState(false)
    const [prompt, setPrompt] = useState("")
    const lastId = useRef<string|null>(null);

    async function enviarPrompt() {
        const texto = prompt.trim()
        console.log(texto)

        if (waitingResponse || !texto) return

        setPrompt("")
        setBubbles((prev) => [...prev, {content: texto, fromClient: true}])
        setWaitingResponse(true)

        try {
            const rp = await fetch("/api/tienda/chatbot", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(
                    {
                        question: texto,
                        lastId: lastId.current
                    }
                )
            })
            if (!rp.ok) {
                console.error("Error al consultar /api/tienda/chatbot:", rp.status)
                return
            }

            const json = await rp.json()

            lastId.current = json.lastId
            setBubbles((prev) => [...prev, {content: json.text, fromClient: false}])

            //void playVoice(json.text)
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
                                    <BubbleContent>
                                        {b.fromClient
                                            ? b.content
                                            : <Markdown>{b.content}</Markdown>
                                        }
                                    </BubbleContent>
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