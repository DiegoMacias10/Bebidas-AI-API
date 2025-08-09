import { openrouter } from '../lib/ai'
import {streamText} from 'ai'

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openrouter('meta-llama/llama-3.3-70b-instruct:free'),
            prompt: prompt,
            system: 'Eres un bartender y solo puedes dar respuestas relacionadas a bebidas de cualquier tipo'
        })

        return result.textStream
    }
}