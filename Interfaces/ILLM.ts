export default interface ILLM{
    askAi(query:string):Promise<string>;
    findBestOutput(query:string,outputs:string[]):Promise<number>;
}