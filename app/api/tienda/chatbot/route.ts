import {NextRequest, NextResponse} from "next/server";
import {clientAi, model} from "@/lib/openai";
import {ResponseInput} from "openai/resources/responses/responses";
import {tools, toolsFunctions} from "@/app/api/tienda/chatbot/service";

const instruccion = `Responde libremente`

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

    let input: ResponseInput = [{role: "user", content: question}]
    let previousId = lastId

    for (let i = 0; i < 5; i++) {
        const response = await clientAi.responses.create({
            model: model,
            tools: tools,
            instructions: instruccion,
            input: input,
            previous_response_id: previousId,
            max_output_tokens: 2000,
            reasoning: {effort: "low"}
        })

        const calls = response.output.filter(o=>o.type === "function_call")

        if (calls.length === 0) return NextResponse.json({text: response.output_text, lastId: response.id})

        previousId = response.id

        input = await Promise.all(calls.map( async (call) => {
            const fnName = call.name
            const args = JSON.parse(call.arguments)

            console.log(`Function call ${fnName}( ${JSON.stringify(args)})`)

            let resultado : any

            try {
                resultado = await toolsFunctions[fnName](args)
            } catch (err) {
                resultado = {
                    error: err instanceof Error ? err.message : "Unknow Error"
                }
            }

            console.log(`Function Result ${JSON.stringify(resultado)}`)

            return {
                type: "function_call_output" as const,
                call_id: call.call_id,
                output: JSON.stringify(resultado) ?? "null"
            };
        }))
    }
    
    return NextResponse.json({
        msg: "too much function request, max 5 per user prompt",
        lastId: previousId
    })
}