import OpenAi from 'openai'

const clientAi = new OpenAi({
    baseURL: process.env.FOUNDRY_URI,
    apiKey: process.env.FOUNDRY_KEY
})

const model = process.env.FOUNDRY_LLM || "gpt-6-luna"

export {clientAi,model}