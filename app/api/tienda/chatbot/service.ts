import {type ResponseInput, type Tool} from "openai/resources/responses/responses";

export const chatBotTools: Tool[] = [
    {
        type: "function",
        name: "",
        description: "",
        parameters: {
            type: "object",
            properties: {
                dni: {type: "string", description: ""},
            },
            required: ["dni"],
            additionalProperties: false
        },
        strict: true
    }
]