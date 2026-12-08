# AI Ecosystem Core

The central architecture and integration contract for the FlickScience AI ecosystem.

This repository is the **control plane for architecture**, not a dumping ground for every application's source code. It defines project boundaries, shared contracts, governance, integration standards, and the ecosystem registry. Executable products remain in their own repositories or deployment workspaces and integrate through documented interfaces.

## Ecosystem principles

- **Modular by default:** each product or capability has a clear owner, interface, and lifecycle.
- **GitHub-centred:** source history, review, CI, releases, and project integration are coordinated here.
- **API-first:** projects integrate through versioned, documented contracts rather than hidden coupling.
- **Evidence-led:** decisions, tests, operational status, and known limitations are recorded.
- **Secure by default:** no credentials, personal data, production URLs containing secrets, or private operational details in this public repository.
- **Human approval for irreversible actions:** deployments, paid resources, production changes, and real-money operations require explicit approval.

## Repository map

- `docs/architecture.md` — ecosystem architecture and boundaries.
- `docs/decisions/` — architecture decision records.
- `registry/projects.json` — machine-readable project inventory.
- `governance/` — contribution, security, and change-control rules.
- `schemas/` — shared interface schemas as they are stabilised.

## Current integrated projects

The initial registry includes **Tennis Observation Intelligence (TOI)** as an ecosystem project. Its operational data, credentials, and private implementation details do not belong in this public repository.

## Working agreement

The ecosystem owner defines goals and approves consequential actions. Maintainers are responsible for technical design, implementation, tests, security review, and accurate status reporting. Never represent planned or scaffolded work as operationally verified.

## Contributing

Read [the architecture](docs/architecture.md), [governance rules](governance/CONTRIBUTING.md), and [security policy](SECURITY.md) before proposing changes.
