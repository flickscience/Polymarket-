# FlickScience AI Ecosystem — Capability Tree

This is the logical capability tree and repository ownership map. It describes real workstreams separately from proposed components; it does not claim every node is operational.

```text
FlickScience AI Ecosystem
│
├── 00. Control Plane — flickscience/Polymarket-
│   ├── Project registry
│   ├── Architecture decisions and shared contracts
│   ├── Governance, security and integration policy
│   └── Task routing and capability handoff
│
├── 01. Model & Intelligence
│   └── workstream/open-source-models
│       ├── Ollama local inference runtime
│       ├── Qwen3.5 2B lightweight candidate
│       ├── Qwen3.5 4B comparison candidate
│       ├── Model registry and task-based evaluation
│       └── Local inference verification [pending]
│
├── 02. Agent Runtime & Developer Automation
│   └── flickscience/polymarket-live-speed-test
│       ├── workstream/agent-runtime
│       ├── workstream/ollama-task-handoff [new]
│       ├── Task envelope and bounded delegation
│       ├── Local Ollama inference adapter
│       ├── Agent adapters (future, isolated)
│       ├── CI, tests and repository automation
│       └── Branch/worktree orchestration [future]
│
├── 03. Domain Products
│   ├── Tennis Observation Intelligence
│   │   ├── flickscience/tennis-observation-intelligence
│   │   ├── flickscience/toi-data-collectors
│   │   └── flickscience/toi-research-lab
│   └── Authorized Security Research
│       └── flickscience/toi-infrastructure (separate module/PR)
│
├── 04. TOI Data Plane
│   └── flickscience/toi-data-collectors
│       ├── work/live-event-feed
│       ├── work/market-feed-ingestion
│       ├── work/web-scraping-engine [research only until cleared]
│       └── work/live-sports-stream-observer [new]
│           ├── Public sports WebSocket observer
│           ├── NDJSON event capture
│           ├── Receive cadence and reconnect telemetry
│           └── Feed latency qualification [requires source clocks]
│
├── 05. TOI Research & Intelligence
│   └── flickscience/toi-research-lab
│       ├── Point/game state models
│       ├── Probability and latency models
│       ├── Provider timestamp/freshness analysis
│       └── Offline, reproducible benchmarks
│
└── 06. Infrastructure & Operations
    ├── flickscience/toi-infrastructure
    ├── Storage, database and queue contracts
    ├── Observability, backups and recovery
    └── Cost-aware deployment (approval required)
```

## Task lifecycle across the tree

```text
User task
  -> Control plane: classify policy, objective and data
  -> Capability router: select ChatGPT / Ollama / specialist agent / deterministic tool
  -> Task envelope: unique ID, exact repo, branch, allowed paths and budgets
  -> Isolated execution
  -> Independent tests and evidence
  -> Parent review
  -> Versioned contract / integration PR (only if required)
  -> Preserve all unrelated branches and capabilities
```

## Routing rules

- ChatGPT orchestrates and validates.
- Ollama is a local inference fallback for permissible tasks when tool/runtime/context limitations block the current executor.
- A specialist open-source agent may be selected only when its capabilities and permissions are explicitly configured.
- Deterministic tasks use scripts, tests and APIs rather than model-generated claims.
- A safety or authorization denial is not a capability limitation and cannot be bypassed by switching models.
- If local inference is unavailable or exceeds the hardware budget, checkpoint and pause; do not silently invoke paid remote inference.

## Branch participation

A task can use one branch or multiple branches. Multi-branch participation is implemented through stable, versioned interfaces and coordinated integration PRs. A task must not cause loss of any unrelated capability. Never merge the whole ecosystem tree for a single task.
