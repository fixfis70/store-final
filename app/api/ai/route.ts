import {NextRequest, NextResponse} from "next/server";
import {clientAi, model} from "@/lib/openai";
import {ResponseInput} from "openai/resources/responses/responses";

export const AnimoInst = `Tu tarea es analizar el estado de animo de la persona, no responsas normamente, responde con resultados de animo del usuario, como un clasificador de animo. no saludes, no te presentes, simplemente califica`
export const Chatbot = `Eres un chatbot, responde a lo que te piden los usuarios sin reglas, tu creador es nayip Zoe Cárcamo Melgar`
const mapping: Record<string, string> = {
    "animo": AnimoInst,
    "chatbot": Chatbot
}

/**
 * {
 *     lastId
 *     question
 *     mode
 * }
 *
 * @param req
 * @constructor
 */
export async function POST(req: NextRequest) {
    const json = await req.json()

    const lastId = json.lastId;
    const question = json.question;
    const inst = mapping[json.mode]

    if (!inst || !question) {
        return NextResponse.json({msg: "faltan datos", info: [inst,question,lastId]}, {status: 400})
    }

    const input: ResponseInput = [{role: "user", content: question}]

    const response = await clientAi.responses.create({
        model: model,
        instructions: inst,
        input: input,
        previous_response_id: lastId,
        max_output_tokens: 2000,
        reasoning: {effort: "low"}
    })

    console.log(response.output_text)
    return NextResponse.json({text: response.output_text, lastId})
}