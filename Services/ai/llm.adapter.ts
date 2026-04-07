import ILLM from "../../Interfaces/ILLM";
import OpenAI from "openai";

interface LLMConfig {
    apiKey: string;
    model: string;
    temperature: number;
    top_p: number;
    max_tokens: number;
}

export default class LLM implements ILLM{
    private readonly model: string;
    private readonly temperature: number;
    private readonly top_p: number;
    private readonly max_tokens: number;
    private readonly openai:OpenAI;

    constructor(config:LLMConfig) {
        this.max_tokens=config.max_tokens;
        this.model=config.model;
        this.temperature=config.temperature;
        this.top_p=config.top_p;
        this.openai = new OpenAI({
            apiKey: config.apiKey,
            baseURL: "https://integrate.api.nvidia.com/v1",
        });
    }

    async askAi(query:string):Promise<string>{
        const completion = await this.openai.chat.completions.create({
            model: this.model,
            messages: [{"role":"user","content":`${query}`}],
            temperature: this.temperature,
            top_p: this.top_p,
            max_tokens: this.max_tokens,
            stream: true
        })

        let output = "";

        for await (const chunk of completion) {
            output+=(chunk.choices[0]?.delta?.content || '');
        }
        return output;
    }
    async findBestOutput(query:string,outputs:string[]):Promise<number>{
        return 1;
    }

}

