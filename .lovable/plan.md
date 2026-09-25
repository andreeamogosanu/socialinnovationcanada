# Rename Add and verify links

## Changes
- Rename the main “Contribute” action and dialog wording to “Add,” while keeping clear labels for edits, reports, and resources.
- Re-run the organization website checker and review every flagged result so bot-blocked pages are not mistaken for broken sites.
- Audit every “Resources Available” link, checking both whether the page opens and whether it matches the claimed resource type.
- Correct clearly outdated links when an authoritative replacement is available; otherwise leave the data unchanged and give you a short manual-check list.

## Verification
- Confirm the updated Add flow in the live preview.
- Recheck corrected links and confirm the app remains error-free.

## Technical details
- Keep existing organization-link status tracking intact.
- Treat redirects as valid, distinguish access blocks/timeouts from confirmed 404/410 failures, and inspect resource links separately from main websites.