import dotenv from "dotenv";
import LLM from "./LLM";
dotenv.config({
    path: "../.env"
});

export const DeepSeek=new LLM(
    (process.env.DEEPSEEK_API_KEY||"failed"),
    "deepseek-ai/deepseek-v3.2",
    1,
    0.95,
    8192
)
DeepSeek.askAi("hello").then(r => console.log(r));