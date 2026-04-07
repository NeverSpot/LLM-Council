import dotenv from "dotenv";
dotenv.config({
    path: "../.env"
});

export const AI_MODELS_CONFIG={
    deepseek: {
        apiKey: (process.env.DEEPSEEK_API_KEY||""),
        model: "deepseek-ai/deepseek-v3.2",
        temperature: 1,
        top_p: 0.95,
        max_tokens: 8192
    },
    kimi:{
        apiKey: (process.env.KIMI_API_KEY||""),
        model: "moonshotai/kimi-k2-instruct",
        temperature: 0.6,
        top_p: 0.9,
        max_tokens: 4096
    },
    zAi:{
        apiKey: (process.env.ZAI_API_KEY||""),
        model: "z-ai/glm4.7",
        temperature: 1,
        top_p: 1,
        max_tokens: 16384
    }
}