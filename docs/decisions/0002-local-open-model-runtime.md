# ADR 0002: Local open-model runtime baseline

- Status: Accepted for the initial implementation
- Date: 2026-12-08
- Scope: ecosystem-level default for local inference experiments; not a production model mandate

## Decision

1. Use **Ollama** as the first local model-serving runtime. It has a local HTTP API and supports model discovery, chat, tool calls, and schema-constrained output.
2. Use **Qwen3.5 2B** (`qwen3.5:2b`) as the default smoke-test model. It is a lightweight starting point, not the assumed coding-agent model.
3. Evaluate **Qwen3.5 4B** (`qwen3.5:4b`) as an optional quality/latency comparison on machines with sufficient memory.
4. Keep the model-provider interface OpenAI-compatible where possible. Applications must not depend directly on Ollama-specific response formats outside the adapter boundary.
5. Treat OpenHands as an optional agent-runtime integration, not a required dependency of the core repository. Its local-model documentation warns that tool-heavy agent workflows need stronger models, large context windows, and preferably GPU-backed serving.

## Hardware profile and constraints

The currently recorded development laptop has 8 GB RAM, an Intel Core 3 100U CPU and integrated graphics. On that machine:

- Start with Qwen3.5 2B, a quantized build where available, and a modest context window.
- The 4B variant is an experiment only; monitor memory pressure and latency.
- Do not claim that the laptop can reliably run a full coding agent locally. A successful chat smoke test does not prove reliable tool use.
- For larger agentic coding workloads, use a separately approved GPU-backed host or a hosted model endpoint. No paid endpoint or cloud compute is enabled by this decision.

## Initial interface

- Runtime: Ollama
- Default local endpoint: `http://127.0.0.1:11434`
- Default model: `qwen3.5:2b`
- Health/model inventory: `GET /api/tags`
- Inference smoke test: `POST /api/chat` with `stream: false`

The endpoint is loopback-only by default. Do not expose it to a public network without authentication, network restrictions and an explicit security review.

## Acceptance criteria

- A developer can install Ollama, pull the default model and run the repository smoke test.
- The smoke test verifies the configured model is present and that a non-empty response is returned.
- The test fails with actionable errors when the server is unavailable, the model is missing, or inference fails.
- CI validates the script syntax and repository contracts without downloading model weights or requiring a GPU.
- Results are described accurately: local inference verified on a machine only after the smoke test is actually run there.

## Deferred

- Benchmark suite across CPU/GPU hardware.
- Model routing between local and hosted providers.
- Embeddings, vector store and retrieval.
- Fine-tuning or LoRA.
- OpenHands deployment and tool-permission policy.
- Production hosting, costs, secrets and monitoring.

## References

- Ollama model catalogue: https://ollama.com/library/qwen3.5
- Ollama API: https://docs.ollama.com/api
- OpenHands local LLM guidance: https://docs.openhands.dev/openhands/usage/llms/local-llms
