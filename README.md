# Wayde Garrett guest membership portal

Multi-page Cloudflare Pages source. Not production-ready until the checklist below is completed.

## Pages
Home, About, Ranch Life, Membership, Guest Checkout, Payment Status, Contact, Terms and Privacy are separate HTML pages. Navigation links open separate pages.

## Pricing
Silver $48, Gold $99, Platinum $210 USD. Each is a one-time 30-day term with no automatic renewal. Approved discount is limited to 0% or 15%.

## Cloudflare Pages
Framework: None. Build command: blank. Build output directory: `public`. Root: `/`. Keep `/functions` at repository root.

## Supabase
Run `supabase/schema.sql` in Supabase SQL Editor. Add these Cloudflare Pages variables/secrets:
- `SUPABASE_URL`: project URL only, e.g. https://PROJECT.supabase.co (do NOT append /rest/v1/)
- `SUPABASE_SERVICE_ROLE_KEY`: secret
- `PAYSTACK_SECRET_KEY`: secret
- `SITE_URL`: deployed site URL
- `ADMIN_API_KEY`: long random secret

Never place secrets in public files or share them in screenshots/messages.

## Payment setup
Use a legitimate, approved merchant account belonging to the actual seller/operator. Confirm USD acceptance and settlement eligibility for the merchant's country. Do not use someone else's credentials or misrepresent location. Test with provider test keys first.

Management creates a private one-time link by POSTing `/api/admin/create-link` with header `x-admin-key: ADMIN_API_KEY` and JSON such as `{"plan":"gold","discount_percent":15,"customer_email":"optional@example.com"}`. Send the returned URL privately. Never expose the admin key in browser code.

Set Paystack webhook URL to `https://YOUR-SITE.pages.dev/api/paystack-webhook`.

## Before launch
Confirm authorization to use Wayde Garrett's name, likeness and content; display the legal seller/operator name and real support contact; replace/review legal notices; publish only benefits actually delivered; establish refund policy; test valid, expired and used links, payment failure, wrong amount, duplicate webhook and verification; add transactional email if email receipts are promised. This source package does not send email receipts or include a public admin dashboard. No real payment can work until provider approval, secrets and database are configured.
