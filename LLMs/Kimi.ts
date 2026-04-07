import IKimi from "../Interfaces/IKimi.js";
import OpenAI from 'openai';
import dotenv from "dotenv";

dotenv.config({
    path: "../.env"
});

const openai = new OpenAI({
    apiKey: process.env.KIMI_API_KEY,
    baseURL: 'https://integrate.api.nvidia.com/v1',
})

export const Kimi :IKimi={
    temperature: 0.6,
    top_p: 0.9,
    max_completion_tokens: 4096,
    async askAi(query: string): Promise<string> {
        const completion = await openai.chat.completions.create({
            model: "moonshotai/kimi-k2-instruct",
            messages: [{"role":"user","content":`${query}`}],
            temperature: this.temperature,
            top_p: this.top_p,
            max_completion_tokens: this.max_completion_tokens,
            stream: true
        })

        let output:string="";
        for await (const chunk of completion) {
            output+=chunk.choices[0]?.delta?.content || '';
        }
        return output;
        },
    async findBestOutput(query:string,outputs:string[]): Promise<number>{
        return 4;
    }
}
console.log(await Kimi.askAi("hello"));