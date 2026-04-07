import dotenv from "dotenv";
import LLM from "./llm.adapter";
dotenv.config({
    path: "../.env"
});
import {AI_MODELS_CONFIG as config} from "./ai.config";

export const ZAi=new LLM(config.zAi);

export const Kimi=new LLM(config.kimi);

export const Deepseek=new LLM(config.deepseek);

// ZAi.askAi("hello").then(r => console.log(r));