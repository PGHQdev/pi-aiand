import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/**
 * ai& Provider Extension for pi
 *
 * Registers ai& (https://aiand.com) as an OpenAI-compatible inference provider.
 *
 * Authentication:
 *   Run `pi auth login aiand` and enter your API key when prompted.
 *   Or pass `--api-key sk-...` on the CLI.
 *
 * Usage:
 *   pi --model deepseek-ai/deepseek-v4.1-flash-1214 "your prompt"
 *
 * This extension uses a static list for fast startup and offline availability.
 * The list is synced from the public ai& `GET /v1/models` response and omits
 * models without tool calling; availability and pricing can vary by organization.
 */

async function loginAiand(callbacks: any) {
	const key = await callbacks.onPrompt({ message: "Enter your ai& API key:" });
	return {
		refresh: key,
		access: key,
		expires: Date.now() + 100 * 365 * 24 * 60 * 60 * 1000, // 100 years
	};
}

async function refreshAiand(credentials: any) {
	return credentials; // API keys don't expire
}

function getApiKey(credentials: any) {
	return credentials.access;
}

export default function (pi: ExtensionAPI) {
	pi.registerProvider("aiand", {
		name: "aiand",
		baseUrl: "https://api.aiand.com/v1",
		api: "openai-completions",
		apiKey: "$AIAND_API_KEY",
		authHeader: true,
		oauth: {
			name: "aiand",
			login: loginAiand,
			refreshToken: refreshAiand,
			getApiKey,
		},
		// USD per million tokens. ai& bills in the organization's currency (USD or JPY).
		models: [
			{
				id: "zai-org/glm-5.3-flash",
				name: "GLM 5.3 Flash",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_550,
				maxTokens: 16_384,
				cost: { input: 0.15, output: 0.5, cacheRead: 0.03, cacheWrite: 0 },
			},
			{
				id: "google/gemma-4-31b-it",
				name: "Gemma 4 31B IT",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 262_144,
				maxTokens: 16_384,
				cost: { input: 0.2, output: 0.5, cacheRead: 0.05, cacheWrite: 0 },
			},
			{
				id: "openai/gpt-oss-120b",
				name: "GPT-OSS 120B",
				reasoning: true,
				input: ["text"],
				contextWindow: 131_072,
				maxTokens: 16_384,
				cost: { input: 0.15, output: 0.6, cacheRead: 0.08, cacheWrite: 0 },
			},
			{
				id: "deepseek-ai/deepseek-v4.1-flash-1017",
				name: "DeepSeek V4.1 Flash 1017",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 0.3, output: 0.6, cacheRead: 0.02, cacheWrite: 0 },
			},
			{
				id: "deepseek-ai/deepseek-v4.1-flash-1214",
				name: "DeepSeek V4.1 Flash 1214",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 0.3, output: 0.6, cacheRead: 0.02, cacheWrite: 0 },
			},
			{
				id: "deepseek-ai/deepseek-v4-pro-0813",
				name: "DeepSeek V4 Pro 0813",
				reasoning: true,
				input: ["text"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 1, output: 2.5, cacheRead: 0.25, cacheWrite: 0 },
			},
			{
				id: "zai-org/glm-5.4",
				name: "GLM 5.4",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 0.84, output: 2.8, cacheRead: 0.154, cacheWrite: 0 },
			},
			{
				id: "qwen/qwen3.8-27b",
				name: "Qwen 3.8 27B",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 262_144,
				maxTokens: 16_384,
				cost: { input: 0.4, output: 3, cacheRead: 0.2, cacheWrite: 0 },
			},
			{
				id: "amazon-fmr/ergo",
				name: "Ergo",
				reasoning: true,
				input: ["text"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 1, output: 3, cacheRead: 0.03, cacheWrite: 0 },
			},
			{
				id: "zai-org/glm-5.3",
				name: "GLM 5.3",
				reasoning: true,
				input: ["text"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 1, output: 4, cacheRead: 0.3, cacheWrite: 0 },
			},
			{
				id: "meta/muse-spark-open",
				name: "Muse Spark Open",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 1.25, output: 4.25, cacheRead: 0.15, cacheWrite: 0 },
			},
			{
				id: "moonshotai/kimi-k3.1-pro",
				name: "Kimi K3.1 Pro",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 2, output: 10, cacheRead: 0.2, cacheWrite: 0 },
			},
			{
				id: "moonshotai/kimi-k3",
				name: "Kimi K3",
				reasoning: true,
				input: ["text", "image"],
				contextWindow: 1_048_576,
				maxTokens: 16_384,
				cost: { input: 3, output: 12.5, cacheRead: 0.5, cacheWrite: 0 },
			},
		],
	});
}
