import {getVoice} from "@/lib/cognitiveservices";

export async function POST(req: Request) {
    const { text } = await req.json()

    const audio = await getVoice(text)

    return new Response(new Uint8Array(audio), {
        headers: {
            'Content-Type': 'audio/wav',
            'Content-Length': audio.length.toString()
        }
    })
}
