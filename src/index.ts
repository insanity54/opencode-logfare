import { Model, Plugin, Provider } from "@opencode/plugin"

export default Plugin.define({
  id: "logfare",
  async setup(ctx) {
    const providerID = Provider.ID.make("logfare")

    // Define available Logfare models
    const models = [
      { ...Model.Info.default(providerID, Model.ID.make("glm-5.3-flash")), name: "GLM-5.3 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("deepseek-v3.2")), name: "DeepSeek v3.2" },
      { ...Model.Info.default(providerID, Model.ID.make("kimi-k2.5")), name: "Kimi K2.5" },
      { ...Model.Info.default(providerID, Model.ID.make("grok-4.6")), name: "Grok 4.6" },
      { ...Model.Info.default(providerID, Model.ID.make("qwen-3.8-max")), name: "Qwen 3.8 Max" },
      { ...Model.Info.default(providerID, Model.ID.make("nova-3")), name: "Nova 3" },
      { ...Model.Info.default(providerID, Model.ID.make("lucid-origin")), name: "Lucid Origin" },
      { ...Model.Info.default(providerID, Model.ID.make("glm-5")), name: "GLM-5" },
      { ...Model.Info.default(providerID, Model.ID.make("deepseek-v4-flash-0731")), name: "DeepSeek v4 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("kimi-k2.6")), name: "Kimi K2.6" },
      { ...Model.Info.default(providerID, Model.ID.make("auto")), name: "Auto (Best Available)" },
    ]

    // Register Logfare provider using OpenAI-compatible package
    await ctx.provider.transform((editor) => {
      editor.add({
        info: {
          ...Provider.Info.empty(providerID),
          name: "Logfare",
          activation: "enabled",
          package: "@opencode/ai/providers/openai-compatible",
          settings: {
            baseURL: "https://api.logfare.ai/v1",
            apiKey: "${LOGFARE_API_KEY}"
          },
        },
        models
      })
    })

    ctx.log?.info("Logfare plugin loaded successfully")
  }
})