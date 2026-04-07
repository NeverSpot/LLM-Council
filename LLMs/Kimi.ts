import dotenv from "dotenv";
import LLM from "./LLM";
dotenv.config({
    path: "../.env"
});

export const Kimi=new LLM(
    (process.env.KIMI_API_KEY||"failed"),
    "moonshotai/kimi-k2-instruct",
    0.6,
    0.9,
    4096
)
Kimi.askAi("hello").then(r => console.log(r));