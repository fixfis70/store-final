import {NextRequest, NextResponse} from "next/server";
import {clientAi, model} from "@/lib/openai";
import {ResponseInput} from "openai/resources/responses/responses";

const instruccion = ``

/**
 * {
 *     lastId
 *     question
 * }
 *
 * @param req
 * @constructor
 */
export async function POST(req: NextRequest) {
    const json = await req.json()

    const lastId = json.lastId;
    const question = json.question;

    if (!question) {
        return NextResponse.json({msg: "faltan datos", info: [question,lastId]}, {status: 400})
    }

    const input: ResponseInput = [{role: "user", content: question}]

    const response = await clientAi.responses.create({
        model: model,
        instructions: instruccion,
        input: input,
        previous_response_id: lastId,
        max_output_tokens: 2000,
        reasoning: {effort: "low"}
    })

    console.log(response.output_text)
    return NextResponse.json({text: response.output_text, lastId})
}