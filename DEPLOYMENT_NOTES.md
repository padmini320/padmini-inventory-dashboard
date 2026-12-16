# Deployment and demonstration notes

Do not claim the project is live until you have deployed it and tested the public URLs. Deployment requires your own Supabase, Render and Vercel accounts and credentials.

Recommended demo sequence:
1. Sign in as Admin; show dashboard cards and both charts.
2. Open Inventory; search, sort and paginate.
3. Add a product, edit it, then delete a disposable demo product.
4. Sign out and sign in as Staff; show that Add/Edit/Delete controls are unavailable.
5. Attempt an admin-only API operation as Staff and show the API returns HTTP 403.
6. Open GitHub Actions and show the latest workflow run is green.

Screenshots and live URLs should be captured only after these checks pass.
