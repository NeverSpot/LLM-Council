import IDeepSeek from "../Interfaces/IDeepSeek.js";
import OpenAI from 'openai';
import dotenv from "dotenv";
dotenv.config({
    path: "../.env"
});





const openai = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: 'https://integrate.api.nvidia.com/v1',
})


export const DeepSeek:IDeepSeek={
    temperature: 1,
    top_p: 0.95,
    max_completion_tokens: 8192,
    async askAi(query: string): Promise<string> {

        const completion = await openai.chat.completions.create({
            model: "deepseek-ai/deepseek-v3.2",
            messages: [{"role":"user","content":`${query}`}],
            temperature: this.temperature,
            top_p: this.top_p,
            max_completion_tokens: this.max_completion_tokens,
            stream: true
        })

        let output = "";
        let reasoning = "";

        for await (const chunk of completion) {
            if (!chunk.choices?.length) continue;

            const delta: any = chunk.choices[0].delta;

            if (delta?.reasoning_content) {
                process.stdout.write(delta.reasoning_content);
                reasoning += delta.reasoning_content;
            }

            if (delta?.content) {
                process.stdout.write(delta.content);
                output += delta.content;
            }
        }

        return JSON.stringify(output);
        },
    async findBestOutput(query: string, outputs: string[]): Promise<number> {
        return 1;
    }
}

console.log(await DeepSeek.askAi("Hello english"));