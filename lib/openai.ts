import OpenAi from 'openai'

const client = new OpenAi({
    baseURL: process.env.FOUNDRY_URI,
    apiKey: process.env.FOUNDRY_KEY
})

const model = process.env.FOUNDRY_LLM || "gpt-6-luna"

export {client,model}