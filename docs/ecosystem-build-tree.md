# Ecosystem Build Tree and Zero-Licence-Cost Strategy

## Target tree

```text
AI ECOSYSTEM
|
+-- 00 Core Control Plane [this repository]
|   +-- Architecture and decision records
|   +-- Project registry and shared contracts
|   +-- Security and governance baseline
|
+-- 01 Development & Automation [companion repository]
|   +-- Repository intake and issue triage
|   +-- Coding-agent workflows
|   +-- Branch / PR / CI orchestration
|   +-- Test, review, release and rollback
|
+-- 02 Model & Intelligence [proposed module]
|   +-- Model adapters and routing
|   +-- Local inference and open-weight models
|   +-- Prompt/model evaluation
|   +-- Short-term and long-term memory interfaces
|
+-- 03 Agent Runtime [proposed module]
|   +-- Task planner and scheduler
|   +-- Tool registry and permission broker
|   +-- Durable task state and queues
|   +-- Audit log, telemetry and human approvals
|
+-- 04 Domain Projects
|   +-- Tennis Observation Intelligence
|   +-- Future independent applications
|
+-- 05 Specialist Workflows
|   +-- Authorized security research / bug bounty
|   +-- Data and market research
|   +-- Business and product intelligence
|
+-- 06 Infrastructure & Operations
    +-- Hosting / compute adapters
    +-- Database, storage and queue adapters
    +-- CI/CD, backups, monitoring and recovery
```

## Cost strategy

Prefer permissively licensed software and self-hosting where it is genuinely cheaper. Keep model inference, agent runtime and workflow orchestration replaceable. Public GitHub repositories can use Actions without minute charges; private repository minutes have plan limits. Compute, storage, bandwidth, API usage and maintenance are not assumed free.

## Candidate components (evaluation queue, not yet adopted)

| Layer | Candidate | Initial role | Main caveat |
|---|---|---|---|
| Coding agent | OpenHands | Sandboxed issue-to-PR automation | Requires a supported model and compute |
| Coding agent | OpenCode / Aider | Interactive Git-native coding | Local model quality and machine resources |
| Local model runtime | Ollama / llama.cpp | Local inference adapters | Hardware and model memory requirements |
| Agent framework | smolagents / LangGraph | Tool use and stateful workflows | Framework is not a complete production runtime |
| Security discovery | OWASP Amass | Asset discovery for in-scope targets | Scope validation required |
| Vulnerability checks | Nuclei | Template-driven checks on authorized targets | Safe templates, rate limits and authorization required |
| Web DAST | OWASP ZAP | Controlled application testing | Test environment and scan policy required |
| Supply chain | OpenSSF Scorecard / Trivy | Repository and dependency hygiene | Findings need triage |

## Adoption gate

A candidate is adopted only after checking current upstream activity, licence, dependency health, security posture, resource requirements, offline/self-host options, API compatibility, setup complexity and a reproducible proof of concept. No tool is adopted just because it is popular.

## Workstream policy

Each independent workstream receives its own branch and task acceptance criteria. Integration branches combine only tested changes. The default branch remains protected by review and CI. Production deployments and irreversible operations require owner approval.
