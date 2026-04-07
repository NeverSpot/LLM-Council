export default interface LLM{
    askAi(query:string):Promise<string>;
    findBestOutput(query:string,outputs:string[]):Promise<number>;
    temperature:number,
    top_p: number,
    max_completion_tokens: number,
}