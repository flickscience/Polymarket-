# Ecosystem Architecture

## Purpose

Provide a stable, inspectable foundation for a modular AI ecosystem spanning model access, memory, agents, developer automation, research, applications, data services, and deployment operations.

## Logical layers

1. **Core control plane** — project registry, architecture decisions, shared conventions, integration contracts, release coordination.
2. **Model and intelligence services** — model adapters, routing, evaluation, prompt/version management, retrieval and memory interfaces.
3. **Agent runtime** — task planning, tool permissions, durable state, scheduling, observability, human approval gates.
4. **Developer automation** — repository analysis, code generation, review, tests, CI/CD, release and rollback workflows.
5. **Domain projects** — independently deployable applications such as Tennis Observation Intelligence.
6. **Infrastructure and operations** — databases, queues, object storage, secrets management, monitoring, backups and deployment targets.

## Repository boundaries

- This repository owns ecosystem-level standards and the canonical project registry.
- The companion AI Development & Automation repository owns reusable engineering workflows, agent templates and automation tooling.
- Domain applications own their business logic, domain data models and deployment-specific configuration.
- Shared libraries are extracted only after at least two real consumers demonstrate a stable common need.
- No project may read another project's database directly unless an explicitly reviewed integration contract permits it.

## Task routing and model fallback

ChatGPT is the primary orchestrator. When a task is permissible but blocked by a missing tool, runtime, context capacity or execution capability, the orchestrator may delegate a bounded child task to the local Ollama runtime or an approved open-source agent.

This is a capability fallback, never a policy bypass. The same safety, authorization, privacy and scope checks apply before model selection and to every child agent. A prohibited or unauthorized task must stop; it must not be sent to another model to obtain a disallowed result.

The current Ollama workstream records Qwen3.5 2B as the lightweight baseline and Qwen3.5 4B as a comparison candidate. Local inference remains unverified until a device-level smoke test succeeds. A model being listed in configuration does not mean it is installed or operational.

Every child task must have a unique task ID, explicit acceptance criteria, minimum necessary context, data classification, resource budget, allowed operations, and a dedicated branch/worktree or repository. Child outputs are untrusted proposals and require independent validation. See [Task Routing and Local Handoff](architecture/task-routing-and-local-handoff.md) and [ADR-0002](decisions/ADR-0002-local-model-handoff-and-task-isolation.md).

## Task and branch isolation

- One task = one unique task ID and isolated branch/worktree or dedicated repository.
- Existing base branches and unrelated project capabilities remain unchanged.
- Multiple workstreams may participate through versioned contracts and coordinated integration PRs.
- Do not merge unrelated branches merely to make one task possible.
- Cross-repository integration requires compatibility tests and a reversible integration PR.
- No deployment, paid service, destructive change, or real-money operation without explicit owner approval.

## Integration contract

Every cross-project integration must document:
- producer and consumer;
- purpose and data classification;
- transport and authentication method;
- request/response or event schema and version;
- timeout, retry, idempotency and rate-limit behaviour;
- failure handling and observability;
- owner, tests and compatibility policy.

Prefer authenticated HTTPS APIs or versioned events. Do not share long-lived credentials in source code or repository variables that are exposed to untrusted workflows.

## Project lifecycle

Proposed → Approved → Building → Validating → Operational → Maintenance → Retired.

A project is not Operational until its critical paths, access controls, backups, monitoring and recovery procedures have evidence from tests or live verification.

## Public repository boundary

These repositories are public. Commit only public-safe architecture, templates, schemas and non-sensitive tooling. Keep credentials, personal information, private source exports, internal hostnames, customer data and production configuration in appropriately access-controlled systems.
