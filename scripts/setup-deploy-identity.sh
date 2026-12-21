#!/usr/bin/env bash
# Run as the project administrator from your own Google Cloud Shell.
# Does not change billing, DNS, production releases, or non-hosting apps.
# Creates keyless access limited to the main branch of supadhyay11/dayolabs-site.
set -euo pipefail
PROJECT=dayolabs-website-d3ae4
NUMBER=710822137391
POOL=dayolabs-hosting-ci
PROVIDER=github-main
ACCOUNT=dayolabs-hosting-deploy
EMAIL="${ACCOUNT}@${PROJECT}.iam.gserviceaccount.com"
CONDITION="assertion.repository_owner_id == '48776649' && assertion.repository_id == '1491772201' && assertion.ref == 'refs/heads/main' && assertion.event_name == 'workflow_dispatch'"
MAPPING="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id"
ACTUAL="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')"
[[ "$ACTUAL" == "$NUMBER" ]] || { echo "Project number mismatch. Stop."; exit 1; }
echo "Configuring only $PROJECT ($NUMBER)."
gcloud services enable iam.googleapis.com cloudresourcemanager.googleapis.com iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com --project="$PROJECT"
# Resume is only for the confirmed partial run that created the dedicated account
# and pool but did not create a provider or grant deployment roles.
case "${1:-}" in
  --resume)
    [[ "$(gcloud iam service-accounts describe "$EMAIL" --project="$PROJECT" --format='value(displayName)')" == "Dayolabs marketing site deploy" ]] || { echo "Unexpected service account. Stop."; exit 1; }
    [[ "$(gcloud iam workload-identity-pools describe "$POOL" --location=global --project="$PROJECT" --format='value(displayName)')" == "Dayolabs hosting CI" ]] || { echo "Unexpected identity pool. Stop."; exit 1; }
    [[ -z "$(gcloud iam workload-identity-pools providers list --workload-identity-pool="$POOL" --location=global --project="$PROJECT" --format='value(name)')" ]] || { echo "Pool already has a provider. Stop and inspect."; exit 1; }
    echo "Confirmed dedicated account and empty pool; resuming provider creation."
    ;;
  "")
    if gcloud iam service-accounts describe "$EMAIL" --project="$PROJECT" >/dev/null 2>&1; then
      echo "Dedicated account already exists. Stop and inspect before retrying."; exit 1
    fi
    if gcloud iam workload-identity-pools describe "$POOL" --location=global --project="$PROJECT" >/dev/null 2>&1; then
      echo "Dedicated pool already exists. Stop and inspect before retrying."; exit 1
    fi
    gcloud iam service-accounts create "$ACCOUNT" --display-name="Dayolabs marketing site deploy" --project="$PROJECT"
    gcloud iam workload-identity-pools create "$POOL" --location=global --display-name="Dayolabs hosting CI" --project="$PROJECT"
    ;;
  *) echo "Unknown option. Use no argument or --resume."; exit 1 ;;
esac
gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" --project="$PROJECT" --location=global --workload-identity-pool="$POOL" --display-name="GitHub manual deploy" --issuer-uri="https://token.actions.githubusercontent.com" --attribute-mapping="$MAPPING" --attribute-condition="$CONDITION"
gcloud iam service-accounts add-iam-policy-binding "$EMAIL" --project="$PROJECT" --role=roles/iam.workloadIdentityUser --member="principalSet://iam.googleapis.com/projects/$NUMBER/locations/global/workloadIdentityPools/$POOL/attribute.repository_id/1491772201"
gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$EMAIL" --role=roles/firebasehosting.admin --condition=None
gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$EMAIL" --role=roles/serviceusage.apiKeysViewer --condition=None
echo "Keyless access configured. No keys were created."
echo "Provider: projects/$NUMBER/locations/global/workloadIdentityPools/$POOL/providers/$PROVIDER"
echo "Service account: $EMAIL"
echo "Allow several minutes for IAM propagation, then run the Deploy marketing sites workflow from main."
