import sdk from 'microsoft-cognitiveservices-speech-sdk'
import {resolve} from "node:dns/promises";

const {
    SPEECH_URI,
    SPEECH_KEY,
    SPEECH_WHO
} = process.env

if (!SPEECH_URI && !SPEECH_KEY && !SPEECH_WHO) {
    console.error("Falta key, uri, o voz en cognitive services")
    process.exit(1)
}

const speechConfig = sdk.SpeechConfig.fromEndpoint(
    new URL(SPEECH_URI!), SPEECH_KEY!
)
speechConfig.speechSynthesisVoiceName = SPEECH_WHO!

//const config = sdk.AudioConfig.fromStreamOutput()
const buildSynth = () => new sdk.SpeechSynthesizer(speechConfig, null)

export async function getVoice(textToSpeech: string) {
    const synth = buildSynth()

    return new Promise<Buffer>((resolve, reject) => {
        synth.speakTextAsync(textToSpeech, (result) => {
            synth.close()
            if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
                console.log("Audio generado")
                resolve(Buffer.from(result.audioData))
            } else {
                console.log(`Error ${result.errorDetails}`)

            }
            reject(new Error("Upps"))
        }, (e) => {
            synth.close()
            console.log(`Error en el servicio ${e}`)
            reject(new Error("Upps"))
        })
    })
}

