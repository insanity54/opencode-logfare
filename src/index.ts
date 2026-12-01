import { Model, Plugin, Provider } from "@opencode/plugin"

export default Plugin.define({
  id: "logfare",
  async setup(ctx) {
    const providerID = Provider.ID.make("logfare")

    // Resolve the API key from the environment. Plugin settings are passed
    // through verbatim (no ${VAR} interpolation), so read it directly.
    const apiKey = process.env.LOGFARE_API_KEY
    if (!apiKey) {
      ctx.log?.error("LOGFARE_API_KEY is not set; the Logfare provider will fail to authenticate")
    }

    // Define available Logfare models (IDs must match https://logfare.ai/v1/models)
    const models = [
      { ...Model.Info.default(providerID, Model.ID.make("auto")), name: "Auto (Best Available)" },
      { ...Model.Info.default(providerID, Model.ID.make("glm-5.3-flash")), name: "GLM-5.3 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("deepseek-v4.1-flash")), name: "DeepSeek v4.1 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("deepseek-v3.2")), name: "DeepSeek v3.2" },
      { ...Model.Info.default(providerID, Model.ID.make("minimax-m3.1-flash")), name: "MiniMax M3.1 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("kimi-k3.1-pro")), name: "Kimi K3.1 Pro" },
      { ...Model.Info.default(providerID, Model.ID.make("tencent/hy4-flash")), name: "Tencent HY4 Flash" },
      { ...Model.Info.default(providerID, Model.ID.make("8ball")), name: "8-Ball" },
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
            baseURL: "https://logfare.ai/v1",
            apiKey,
          },
        },
        models
      })
    })

    ctx.log?.info("Logfare plugin loaded successfully")
  }
})