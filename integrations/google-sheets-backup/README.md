# Google Sheets backup for Karma Fire Protection backup website

Destination: https://docs.google.com/spreadsheets/d/1OgaLgMIBbpoZyErgqxoYXU909A3YNrQLZd2py7S3HyY/edit

The spreadsheet already has five backup tabs. One initial copy was performed through an authorized Google Drive connection.

## Enable unattended backups

1. Open the destination Sheet and choose **Extensions → Apps Script**.
2. Replace the new project's Code.gs with the content of [Code.gs](./Code.gs).
3. In **Project Settings → Script properties**, set:
   - `SUPABASE_URL`: `https://dpqqjjjaojqsvdmpffks.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY`: current Supabase service-role key, entered privately. **Never paste this into GitHub or public frontend code**. Rotate any key previously shared.
4. In Apps Script editor select `installHourlyBackup` and click **Run**. Approve the Google OAuth permission prompt. This creates one hourly time-driven trigger and performs the first run.
5. Confirm entries appear in **Enquiries Backup** and **Reviews Backup**. Inspect **Executions** for success or error details.
6. The trigger runs within Google's infrastructure, even when the admin portal is closed.

## Notes

- Each run writes an ID-keyed complete snapshot, clearing trailing rows so edits/deletions are reflected without duplicates. Google Sheets itself is **not** a point-in-time versioned archive; use Drive version history or separate dated exports if immutable history is required.
- The Supabase service-role key bypasses RLS and must live only in private Script Properties. Restrict access to the script and spreadsheet.
- The script uses locks, bounded fetch pages and formula-injection protection for customer-supplied values.
- The `kfp_backup_backup_settings.enabled` database value remains false until the trigger is actually installed and verified by the spreadsheet owner; don't set it true merely because a URL was saved.
- This workflow does **not** rely on a public Apps Script endpoint and does not expose the Google spreadsheet to website visitors.
