# Local open-model setup

This repository defines the ecosystem contract; it does not bundle model weights or run a model in CI.

## Selected baseline

- Runtime: Ollama
- Default smoke-test model: `qwen3.5:2b`
- Optional comparison: `qwen3.5:4b`
- Default endpoint: `http://127.0.0.1:11434`

See [ADR 0002](decisions/0002-local-open-model-runtime.md) for the decision and constraints.

## Local setup

1. Install Ollama from https://ollama.com/download.
2. Open a terminal and pull the default model:

   ```sh
   ollama pull qwen3.5:2b
   ```

3. Confirm the runtime is available:

   ```sh
   ollama list
   ```

4. From the repository root, run:

   ```sh
   npm run model:smoke
   ```

To test the optional 4B variant:

```sh
ollama pull qwen3.5:4b
MODEL=qwen3.5:4b npm run model:smoke
```

PowerShell equivalent:

```powershell
$env:MODEL = "qwen3.5:4b"
npm run model:smoke
```

Optional environment variables:

- `OLLAMA_BASE_URL`: server origin; defaults to `http://127.0.0.1:11434`.
- `MODEL`: model tag; defaults to `qwen3.5:2b`.
- `MODEL_TIMEOUT_MS`: request timeout; defaults to 120000.

## Hardware guidance

A model's advertised weight size is not the same as total runtime memory. Context length, quantization, runtime overhead and other applications all consume RAM. On an 8 GB CPU-only laptop, start with 2B and keep the context modest. Treat 4B as a measured experiment. Do not infer that a model suitable for a short chat is also suitable for autonomous coding.

OpenHands supports local model servers including Ollama, but its local-model guidance notes limitations with weaker models and recommends a capable model, large context and GPU-backed serving for best results. Therefore OpenHands is not part of this laptop's baseline acceptance test.

## Security

- Keep the Ollama listener bound to loopback for local development.
- Never put API keys, private prompts, customer data or credentials in this public repository.
- Do not expose port 11434 publicly.
- Any shared or remote inference endpoint requires authentication, network controls, request limits and a separate review.
- Model output is untrusted input. Tool execution and file writes must remain behind explicit permissions and validation.

## What the smoke test proves

It proves only that the configured local Ollama endpoint lists the selected model and returns a non-empty response to one chat request. It does not prove benchmark quality, tool-call reliability, safety, long-context performance, uptime or production readiness.
