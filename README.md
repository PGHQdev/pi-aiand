<div align="center">

# pi-aiand

### The provider extension that adds open-weight models to [pi](https://pi.dev)

[![npm version](https://img.shields.io/npm/v/pi-aiand.svg)](https://www.npmjs.com/package/pi-aiand)
[![npm total downloads](https://img.shields.io/npm/dt/pi-aiand)](https://www.npmjs.com/package/pi-aiand)
[![GitHub stars](https://img.shields.io/github/stars/PGHQdev/pi-aiand)](https://github.com/PGHQdev/pi-aiand/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![pi package](https://img.shields.io/badge/pi-package-6C5CE7)](https://pi.dev/packages)

One `pi install` and your agent gains 13 [ai&](https://aiand.com) models — including **Kimi K3.1 Pro** with a **1M-token context**, all wired into `/model`. No config, no new SDK.

</div>

## 30-second start

```bash
pi install npm:pi-aiand           # 1. install
export AIAND_API_KEY="sk-..."     # 2. add your key  → console.aiand.com
pi --model zai-org/glm-5.3-flash "explain this repo"   # 3. start coding
```

```console
$ pi --model zai-org/glm-5.3-flash "add a --json flag to the CLI"

  ● reading  src/cli.ts
  ● editing  src/cli.ts   +14 −2
  ● running  bun test     ✓ 23 passed

  Added `--json`: parses argv, prints structured output, keeps the
  human-readable path as the default. Tests green.

  tokens: 4,812 in · 631 out · cost: reported by ai&
```

> Prices below are in US dollars per million tokens. ai& bills in your organization's currency (USD or JPY). Your account's prices and model access may differ.

## What this extension does

- **Registers `aiand` as a pi provider** — Qwen · DeepSeek · Kimi · GLM · Gemma · GPT-OSS · Muse Spark · Ergo show up in `/model` alongside your other providers.
- **Zero config.** No provider block to hand-write, no base URL to look up. `pi install` and you're done.
- **Handles auth for you** — env var, CLI flag, or `pi --login aiand`.
- **Includes the current model set** — model availability is synced from ai& and may vary by organization.

## Models

| Model | Context | Vision | Input / 1M | Cached input / 1M | Output / 1M |
|-------|:-------:|:------:|:----------:|:-----------------:|:-----------:|
| `zai-org/glm-5.3-flash` | **1M** | ✅ | $0.15 | $0.03 | $0.50 |
| `google/gemma-4-31b-it` | 262K | ✅ | $0.20 | $0.05 | $0.50 |
| `openai/gpt-oss-120b` | 131K | — | $0.15 | $0.08 | $0.60 |
| `deepseek-ai/deepseek-v4.1-flash-1017` | **1M** | ✅ | $0.30 | $0.02 | $0.60 |
| `deepseek-ai/deepseek-v4.1-flash-1214` | **1M** | ✅ | $0.30 | $0.02 | $0.60 |
| `deepseek-ai/deepseek-v4-pro-0813` | **1M** | — | $1.00 | $0.25 | $2.50 |
| `zai-org/glm-5.4` | **1M** | ✅ | $0.84 | $0.154 | $2.80 |
| `qwen/qwen3.8-27b` | 262K | ✅ | $0.40 | $0.20 | $3.00 |
| `amazon-fmr/ergo` | **1M** | — | $1.00 | $0.03 | $3.00 |
| `zai-org/glm-5.3` | **1M** | — | $1.00 | $0.30 | $4.00 |
| `meta/muse-spark-open` | **1M** | ✅ | $1.25 | $0.15 | $4.25 |
| `moonshotai/kimi-k3.1-pro` | **1M** | ✅ | $2.00 | $0.20 | $10.00 |
| `moonshotai/kimi-k3` (retires 2027-01-05) | **1M** | ✅ | $3.00 | $0.50 | $12.50 |

USD per million tokens. Synced on 2026-12-31 from the public `GET /v1/models` response. Models without tool calling are omitted. See the [ai& model catalog](https://docs.aiand.com/models/catalog/) for the current list.

## Usage

```bash
pi                                          # interactive → /model to pick any ai& model
pi --model deepseek-ai/deepseek-v4.1-flash-1214 "refactor this to async/await"
pi --model moonshotai/kimi-k3.1-pro "review this architecture"
cat src/utils.ts | pi --model openai/gpt-oss-120b "review for bugs"
```

## Authentication

Set an environment variable and you're done:

```bash
export AIAND_API_KEY="sk-your-api-key-here"
```

<details>
<summary>Other ways to authenticate</summary>

**CLI flag**

```bash
pi --api-key sk-... --model deepseek-ai/deepseek-v4.1-flash-1214 "your prompt"
```

**Interactive login**

```bash
pi --login aiand    # paste your key when prompted
```

**Manual `~/.pi/agent/auth.json`**

```json
{
  "aiand": { "type": "api_key", "key": "sk-your-api-key-here" }
}
```

</details>

Get a key at [console.aiand.com](https://console.aiand.com).

## Configuration

None needed. The extension auto-registers `aiand` as an `openai-completions` provider. The bundled model list is static for fast startup; update the package when ai& changes its model catalog.

## License

MIT
