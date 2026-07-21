## Refresh & health-check pass

Goal: bring the app back to a known-good state after time away, then re-run all automated checks and surface anything that needs your attention.

### 1. Dependency & build refresh
- Reinstall dependencies against current lockfile
- Run typecheck (`tsgo`) and lint
- Run the vitest suite
- Confirm dev server / preview boots without console errors (Playwright smoke on `/`, `/auth`, `/admin`)

### 2. Backend health
- `supabase--cloud_status` to confirm DB/auth are up
- `supabase--linter` for schema/RLS warnings
- `security--run_security_scan` for a fresh finding list
- `code--dependency_scan` for vulnerable npm packages

### 3. Data freshness
- Re-run the `check-broken-links` edge function once to refresh `last_url_checked_at` and auto-file any new broken-link suggestions
- Report count of: total actors, inactive/sunsetted, broken links flagged since last audit, pending suggestions in the admin queue

### 4. Report back
A single summary listing:
- Build/test/lint results
- New security findings (grouped by severity) — no fixes applied yet, you decide which to address
- New broken links & pending admin items
- Any dependency upgrades worth taking

No code or schema changes in this pass — this is diagnostic only. After you review the report, tell me which items to fix and I'll do them in a follow-up.