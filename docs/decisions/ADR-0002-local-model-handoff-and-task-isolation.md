# ADR-0002: Local Model Handoff and Task Isolation

- Status: Proposed
- Date: 2026-12-09
- Owners: Ecosystem owner and maintainers

## Context

ChatGPT can encounter tool, runtime, context-window, or execution limitations while working on permissible tasks. The ecosystem already has a separate Ollama/open-source-model workstream. The user also requires each task to preserve all unrelated project capabilities and to avoid destructive changes.

## Decision

Adopt provider-independent task orchestration with Ollama as the preferred local model endpoint. Delegate only bounded, permissible subtasks when the current executor lacks a capability. Enforce policy before provider selection and identically across all providers.

Every task receives a unique branch/worktree or dedicated repository. Cross-branch participation is coordinated through versioned contracts and integration PRs. No unrelated work is merged, no base branch is modified directly, and no existing capability is removed to satisfy another task.

## Consequences

Positive:
- Work can continue across model/tool limitations without relying on one provider.
- Tasks become auditable, resumable and independently reversible.
- Local models reduce external data transfer and recurring API costs where hardware permits.
- Parallel work can proceed without shared-branch collisions.

Costs and limitations:
- Local model quality and speed must be benchmarked on the actual device.
- Model fallback does not guarantee task completion.
- Multi-repository coordination adds contract and CI maintenance.
- Local inference, tool execution and network access require separate health and permission checks.

## Non-negotiable constraints

- No policy bypass through model substitution.
- No paid services or compute without explicit approval.
- No production deployment, irreversible action or real-money operation without approval.
- No cross-project database coupling without a reviewed contract.
- No integration without tests and measurable evidence.
