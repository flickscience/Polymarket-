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
