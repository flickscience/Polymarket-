#!/usr/bin/env node

const baseUrl = (process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434").replace(/\/$/, "");
const model = process.env.MODEL ?? "qwen3.5:2b";
const timeoutMs = Number.parseInt(process.env.MODEL_TIMEOUT_MS ?? "120000", 10);

if (!Number.isFinite(timeoutMs) || timeoutMs < 1000) {
  console.error("MODEL_TIMEOUT_MS must be an integer of at least 1000.");
  process.exit(2);
}

async function request(path, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { "content-type": "application/json", ...options.headers },
    });
    const body = await response.text();
    if (!response.ok) {
      throw new Error(`${path} returned HTTP ${response.status}: ${body.slice(0, 500)}`);
    }
    try {
      return JSON.parse(body);
    } catch {
      throw new Error(`${path} returned invalid JSON.`);
    }
  } finally {
    clearTimeout(timer);
  }
}

try {
  const inventory = await request("/api/tags");
  const models = Array.isArray(inventory.models) ? inventory.models : [];
  const installed = models.some((entry) => entry.name === model || entry.model === model);
  if (!installed) {
    const names = models.map((entry) => entry.name ?? entry.model).filter(Boolean);
    throw new Error(
      `Model "${model}" is not installed. Run "ollama pull ${model}". Installed: ${names.join(", ") || "(none)"}`,
    );
  }

  const result = await request("/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: "Reply with exactly: LOCAL_MODEL_OK" }],
      stream: false,
      options: { temperature: 0 },
    }),
  });
  const content = result.message?.content?.trim();
  if (!content) throw new Error("Inference completed but the model returned an empty message.");

  console.log("PASS: Ollama endpoint is reachable.");
  console.log(`PASS: Model "${model}" is installed and returned a non-empty response.`);
  console.log(`Response: ${content.slice(0, 300)}`);
  console.log("Note: this is a connectivity smoke test, not a model-quality or agent-reliability benchmark.");
} catch (error) {
  const detail = error?.name === "AbortError"
    ? `Request timed out after ${timeoutMs} ms.`
    : error?.message ?? String(error);
  console.error(`FAIL: ${detail}`);
  console.error("Check that Ollama is running and OLLAMA_BASE_URL points to its local API.");
  process.exit(1);
}
