"use client"

export async function playVoice(text: string) {
    const response = await fetch('/api/ai/voice', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({text})
    })

    if (!response.ok) {
        throw new Error('No se pudo generar el audio')
    }

    const blob = await response.blob()
    const audioUrl = URL.createObjectURL(blob)
    console.log(audioUrl)
    const audio = new Audio(audioUrl)
    await audio.play()

    audio.onended = () => {
        URL.revokeObjectURL(audioUrl)
    }
}