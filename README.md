<p align="center"><img src="assets/logo.png" width="112" alt="Karma Fire Protection · Backup logo"></p>
<h1 align="center">Karma Fire Protection · Backup</h1>
<p align="center"><strong>Responsive public website · Admin portal · Review automation</strong></p>
<p align="center"><a href="https://github.com/ns-matrix/karmafireprotection_Backup">Source</a> · <a href="https://github.com/ns-matrix/karmafireprotection_Backup/issues">Issues</a> · <a href="https://github.com/ns-matrix/karmafireprotection_Backup/actions">Actions</a></p>

## Overview

Independent website implementation with public pages and a Supabase-connected admin interface. The admin code implements authentication, membership-based navigation and realtime subscriptions. Production permissions and deployment require independent verification.

## Architecture

```text
Public HTML / CSS / JS → Website visitors
Admin HTML / JS → Supabase Auth / database / realtime
GitHub Actions → Review sync / backup / quality audit
```

## Local development

Run `python -m http.server 8000` from the repository root and open http://localhost:8000. Admin entry: `admin/index.html`. Use an authorized account; never commit private credentials.

## Automation

| Workflow | Purpose |
|---|---|
| [Admin UI checks](.github/workflows/admin-ui-check.yml) | Static admin checks |
| [Review sync](.github/workflows/review-sync.yml) | Review synchronization |
| [Review backup](.github/workflows/review-backup.yml) | Review backup |
| [Website audit](.github/workflows/website-quality-audit.yml) | Website quality audit |

## Repository structure

- `assets/` — styles, scripts and branding
- `admin/` — admin views and client logic
- `scripts/` — audit and review automation
- `integrations/` — Google Sheets backup integration

## Limitations

Some public content originates from mockups and must be verified before publication. Remote images and external services may require internet access. Review automation requires appropriate credentials. Live backend behavior, form delivery and production security were not tested during this documentation update.
