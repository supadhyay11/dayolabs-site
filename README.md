# DayoLabs marketing sites

Separate static websites, one Firebase project, no app backend changes.

| Source | Firebase Hosting site |
|---|---|
| sites/dayolabs | dayolabs-website-d3ae4.web.app |
| sites/kul | dayolabs-kul-marketing.web.app |
| sites/olivio | dayolabs-olivio-marketing.web.app |

## One-time setup

The project administrator must run `bash scripts/setup-deploy-identity.sh` in their own authenticated Google Cloud Shell. It uses Google Workload Identity Federation, creates no private key, and restricts access to the numeric GitHub repository/owner IDs, main branch and workflow_dispatch event. The service account receives Firebase Hosting Admin and API Keys Viewer in the website project only. No billing changes are made. It stops if the dedicated account or pool already exists; if a partial run fails, inspect the created resources rather than granting broader permissions.

Then run **Deploy marketing sites** in GitHub Actions on main, first selecting **kul**. Verify the default Firebase URL before modifying custom DNS. Select dayolabs only after verifying that the homepage and existing legal pages are ready. After the initial deployment is verified, future push deployment may be enabled by explicitly adjusting the provider condition and workflow trigger.

## Production custom domains

Do not change the Kul CNAME until the new hosting site is populated and verified. DayoLabs' DNS and email remain unchanged.

For Olivio, select **olivio** in the deployment workflow. The workflow creates the dedicated site if missing. Verify the default Firebase URL and connect olivio.dayolabs.com to that site separately. Existing Kul and DayoLabs targets remain unchanged.
