# Google Cloud bootstrap readiness

## Current status

- Google account session is connected to the browser profile.
- Cloud Console is reachable.
- The console welcome UI displayed the string `project-cae4c892-fd7a-4a19-b97`, but this string is **not accepted as a verified GCP project ID**.
- Google Cloud project IDs must be 6–30 characters and follow Google's project-ID syntax. The displayed string is longer than 30 characters, so it is likely a display alias, malformed value, or automation extraction error.
- Cloud Shell loaded, but browser automation could not enter terminal commands. No commands were executed.
- Billing UI previously displayed a linked free-trial account and ₹27,732.38 trial credit. This is not a substitute for CLI/API verification of the actual project ID and billing state.

## Required owner action: one read-only verification

Open Cloud Shell in the correct Google account and run:

```bash
gcloud config get-value project
PROJECT_ID="$(gcloud config get-value project)"
gcloud projects describe "$PROJECT_ID" --format='yaml(projectId,projectNumber,name,lifecycleState)'
gcloud billing projects describe "$PROJECT_ID" --format='yaml(projectId,billingEnabled,billingAccountName)'
```

Or run the repository helper:

```bash
bash scripts/verify-gcp-readiness.sh
```

If the active project ID is unset or invalid, do not guess. In Cloud Console, open the project selector, select the intended project, then open **IAM & Admin → Settings** and copy the exact Project ID and Project number. Re-run the read-only checks.

## Architecture decision

Use GitHub Actions OIDC with Google Workload Identity Federation (WIF), not a long-lived service-account JSON key. Prefer direct WIF when the required Google APIs and permissions support it; use service-account impersonation only when a service-account identity is operationally necessary.

Upstream implementation: [google-github-actions/auth](https://github.com/google-github-actions/auth). Its current v3 action runs on Node 24 and recommends WIF over service-account keys. Follow its README and official Google WIF deployment-pipeline documentation before configuring attributes.

## Security constraints

- Restrict the provider attribute condition to the exact GitHub owner and repository, and preferably the intended branch or protected workflow identity.
- Grant only the minimum resource-specific roles required by each workflow.
- Do not store service-account keys or OAuth refresh tokens in GitHub.
- Do not grant project Owner/Editor to CI identities.
- Keep production deployment in a separate protected environment with required reviewers.
- Never put account IDs, project secrets, credentials, private endpoints, or user data in this public repository.
- Budget alerts are notifications, not hard spending caps.

## Region and service strategy

Candidate primary region: Delhi (`asia-south2`) for India-centric workloads; Mumbai (`asia-south1`) as fallback. Benchmark actual latency and product availability before committing. Do not create regional resources until cost and workload sizing are reviewed.

Evaluate services incrementally, not all at once:
1. GitHub Actions + WIF (identity foundation).
2. Cloud Run for stateless APIs/jobs where appropriate.
3. Artifact Registry only when container images are needed.
4. Secret Manager only for secrets that cannot remain in GitHub OIDC or another approved store.
5. Cloud Logging/Monitoring after a service exists.
6. Cloud Storage / Pub/Sub / Scheduler only when a concrete workload requires them.
7. BigQuery and Vertex AI only after data volume, model choice, and spend limits are assessed.

No APIs are enabled and no billable resources are created by this readiness work.

## Go/no-go gate

Do not bootstrap WIF or enable APIs until all are verified:
- exact project ID and numeric project number;
- project lifecycle state is ACTIVE;
- billing is enabled and linked to the intended trial account;
- GitHub repository allowlist is final;
- IAM principal and attribute conditions are reviewed;
- expected monthly spend and free-trial credit exposure are understood.

## Owner checklist

- [ ] Run the read-only GCP verification commands above.
- [ ] Confirm the exact project ID and project number.
- [ ] Confirm billing is enabled for that project.
- [ ] Review the WIF/IAM plan before applying it.
- [ ] Explicitly approve any API enablement or resource creation that may incur charges.
