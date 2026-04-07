import ILLM from "../Interfaces/ILLM";
import OpenAI from "openai";

export default class LLM implements ILLM{
    private readonly model: string;
    private readonly temperature: number;
    private readonly top_p: number;
    private readonly max_tokens: number;
    private readonly openai:OpenAI;

    constructor(APIKEY: string, model: string, temperature: number, top_p: number, max_tokens: number,) {
        this.max_tokens=max_tokens;
        this.model=model;
        this.temperature=temperature;
        this.top_p=top_p;
        this.openai = new OpenAI({
            apiKey: APIKEY,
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

