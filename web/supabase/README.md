# Contact form setup

Form → `contact_messages` table → database trigger → `/api/new-message` → Resend → inbox.

1. Create a project on the free plan at supabase.com.
2. In the SQL editor, run `migrations/0001_contact_messages.sql`.
3. In the SQL editor, save the webhook address and the same secret you set as
   `CONTACT_WEBHOOK_SECRET` in Vercel:

   ```sql
   select vault.create_secret('https://YOUR-SITE/api/new-message', 'contact_webhook_url');
   select vault.create_secret('YOUR-SECRET', 'contact_webhook_secret');
   ```

4. Fill in the variables from `.env.example` in Vercel.

If an email doesn't arrive, the note is still in the table. `select * from net._http_response
order by created desc` shows what the webhook answered.

Free Supabase projects pause after about a week without activity, so `vercel.json` runs
`/api/keepalive` once a day.
