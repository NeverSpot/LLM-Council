import dotenv from "dotenv";
import LLM from "./LLM";
dotenv.config({
    path: "../.env"
});

export const ZAi=new LLM(
    (process.env.ZAI_API_KEY||"failed"),
    "z-ai/glm4.7",
    1,
    1,
    16384
)
ZAi.askAi("hello").then(r => console.log(r));