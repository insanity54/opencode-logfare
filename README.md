# OpenCode Logfare Plugin

A plugin that adds [Logfare](https://logfare.ai) integration to OpenCode, providing free access to frontier models through the Logfare API.

## Features

- Adds Logfare as a model provider in OpenCode
- Registers a curated set of free Logfare models
- Uses OpenAI-compatible API format for seamless integration

## Installation

### From GitHub (Recommended for local development)

Clone this repository into your OpenCode plugins directory and reference it in your `opencode.json`:

```json
{
  "plugins": [
    "./"
  ]
}
```

Or add the plugin to your OpenCode configuration:

```json
{
  "plugins": [
    "github:insanity54/opencode-logfare"
  ]
}
```

### As an npm package

```bash
npm install opencode-logfare
```

Then add to your `opencode.json`:

```json
{
  "plugins": [
    "opencode-logfare"
  ]
}
```

## Configuration

### 1. Get your Logfare API key

1. Visit [Logfare.ai](https://logfare.ai)
2. Create a free account
3. Copy your API key from the dashboard

### 2. Set the API key

Add the environment variable:

```bash
export LOGFARE_API_KEY="your-api-key-here"
```

Or configure via OpenCode's provider settings:

```json
{
  "providers": {
    "logfare": {
      "apiKey": "${LOGFARE_API_KEY}"
    }
  }
}
```

### 3. Set the model

Use any registered Logfare model:

```json
{
  "model": "logfare/glm-5.3-flash"
}
```

## Available Models

The plugin registers the following Logfare models:

- `logfare/auto` - Auto-select best available model
- `logfare/glm-5.3-flash` - GLM-5.3 Flash
- `logfare/deepseek-v3.2` - DeepSeek v3.2
- `logfare/kimi-k2.5` - Kimi K2.5
- `logfare/grok-4.6` - Grok 4.6
- `logfare/qwen-3.8-max` - Qwen 3.8 Max
- `logfare/nova-3` - Nova 3
- `logfare/lucid-origin` - Lucid Origin
- `logfare/glm-5` - GLM-5
- `logfare/deepseek-v4-flash-0731` - DeepSeek v4 Flash
- `logfare/kimi-k2.6` - Kimi K2.6

## Technical Details

- **Provider ID**: `logfare`
- **Base URL**: `https://api.logfare.ai/v1`
- **Authentication**: Bearer token via `LOGFARE_API_KEY`
- **API Type**: OpenAI-compatible (Chat Completions, Messages, Responses)

## Development

### Project Structure

```
.
├── opencode.json
├── package.json
├── src/
│   └── index.ts
└── README.md
```

### Building

```bash
npm install
npm run build
```

## License

MIT

## Support

- **Logfare API**: [logfare.ai](https://logfare.ai) or support@logfare.ai
- **This plugin**: [GitHub Issues](https://github.com/insanity54/opencode-logfare/issues)

## Privacy Notice

Logfare logs all requests for quality improvement. See the [Logfare Privacy Policy](https://logfare.ai/privacy) for details. You can opt out at any time.