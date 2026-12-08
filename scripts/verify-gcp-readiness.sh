#!/usr/bin/env bash
set -Eeuo pipefail

# Read-only GCP preflight. This script does not enable APIs, create resources,
# modify IAM, or change billing.
command -v gcloud >/dev/null 2>&1 || { echo "ERROR: gcloud CLI not found" >&2; exit 2; }

PROJECT_ID="$(gcloud config get-value project 2>/dev/null | tr -d '\r')"
if [[ -z "$PROJECT_ID" || "$PROJECT_ID" == "(unset)" ]]; then
  echo "ERROR: No active gcloud project. Select the verified project first." >&2
  exit 2
fi

# Google Cloud project IDs are 6-30 chars, lowercase letters/digits/hyphens,
# start with a letter, and cannot end with a hyphen.
if [[ ! "$PROJECT_ID" =~ ^[a-z][a-z0-9-]{4,28}[a-z0-9]$ ]]; then
  echo "ERROR: '$PROJECT_ID' is not a valid GCP project ID format." >&2
  echo "Do not infer or substitute an ID from the project display name." >&2
  exit 3
fi

echo "== Project =="
gcloud projects describe "$PROJECT_ID" \
  --format='yaml(projectId,projectNumber,name,lifecycleState)'

echo
echo "== Billing linkage =="
gcloud billing projects describe "$PROJECT_ID" \
  --format='yaml(projectId,billingEnabled,billingAccountName)'

echo
echo "Read-only preflight complete. No cloud resources or settings were changed."
