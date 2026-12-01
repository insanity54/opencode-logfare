# OpenCode Logfare Plugin

A plugin that adds Logfare integration to OpenCode, providing free access to frontier models through the Logfare API.

## Features

- Adds Logfare as a model provider in OpenCode
- Includes support for 24+ free models including:
  - GLM-5.3 Flash
  - DeepSeek v3.2
  - Kimi K2.5
  - Grok 4.6
  - Qwen 3.8 Max
  - Nova 3
  - Lucid Origin
  - And more...

## Installation

### Method 1: Local Development (Recommended)

Clone this repository and set up the plugin:

```bash
git clone git@github.com:insanity54/opencode-logfare.git
cd opencode-logfare
# The plugin is already in .opencode/plugins/logfare-plugin/
```

### Method 2: Install as npm package

```bash
npm install opencode-logfare-plugin
```

## Configuration

### 1. Get your Logfare API key

1. Visit [Logfare.ai](https://logfare.ai)
2. Create a free account
3. Copy your API key from the dashboard

### 2. Set the API key

Add to your environment or OpenCode config:

```bash
export LOGFARE_API_KEY="your-api-key-here"
```

Or in `opencode.json`:

```json
{
  "providers": {
    "logfare": {
      "apiKey": "${LOGFARE_API_KEY}"
    }
  }
}
```

### 3. Enable the plugin

The plugin loads automatically when placed in `.opencode/plugins/`. To ensure it's loaded, add to your `opencode.json`:

```json
{
  "plugins": ["logfare"]
}
```

## Usage

Once configured, you can use Logfare models in OpenCode just like any other provider:

```json
{
  "model": "logfare/glm-5.3-flash"
}
```

### Available Models

- `glm-5.3-flash` - Fast, capable model
- `deepseek-v3.2` - DeepSeek v3.2
- `kimi-k2.5` - Kimi K2.5
- `grok-4.6` - Grok 4.6
- `qwen-3.8-max` - Qwen 3.8 Max
- `nova-3` - Nova 3
- `lucid-origin` - Lucid Origin
- `glm-5` - GLM-5
- `deepseek-v4-flash-0731` - DeepSeek v4 Flash
- `kimi-k2.6` - Kimi K2.6
- `auto` - Auto-select best available model

## API Information

Logfare provides:
- **Base URL**: `https://api.logfare.ai/v1`
- **Authentication**: Bearer token
- **Compatible with**: OpenAI API format
- **Pricing**: Free tier with logging (see [Logfare.ai](https://logfare.ai) for details)

## Development

### Project Structure

```
.
├── .opencode/
│   └── plugins/
│       └── logfare-plugin/
│           ├── package.json
│           └── src/
│               └── index.ts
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

For issues related to:
- **Logfare API**: Visit [Logfare.ai](https://logfare.ai) or contact support@logfare.ai
- **This plugin**: Open an issue on [GitHub](https://github.com/insanity54/opencode-logfare)

## Privacy Notice

Logfare logs all requests for quality improvement. See [Logfare Privacy Policy](https://logfare.ai/privacy) for details. You can opt out at any time.