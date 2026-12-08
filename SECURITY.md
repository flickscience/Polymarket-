# Security Policy

## Reporting

Do not publish credentials, exploitable vulnerabilities, personal data, or sensitive operational details in public issues. Report security concerns privately through the repository owner's GitHub security reporting channel where available.

## Baseline requirements

- Least-privilege access and short-lived credentials where supported.
- Secrets supplied at runtime through a managed secret store.
- Authentication and authorization enforced server-side.
- Input validation, bounded request sizes, timeouts, rate limits and safe error messages.
- Dependency and workflow review before adopting third-party actions.
- No untrusted pull-request code may access deployment secrets.
- Security-sensitive changes require tests and an explicit review note.

## Scope

This policy applies to the public architecture and tooling in this repository. Domain projects must maintain their own security controls and incident procedures.
