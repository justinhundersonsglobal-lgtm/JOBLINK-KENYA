# JOBLINK KENYA

A responsive Kenya-wide job marketplace starter project.

## Confirmed product rules

- Public visitors can browse published vacancies without paying.
- Job seekers pay a one-time KES 500 fee to activate application access.
- Employers register and publish vacancies free of charge.
- Payment is not a guarantee of employment.
- Employers and job adverts require moderation/verification.

## Included

- React + Vite responsive website.
- Job search with county and category filters.
- Job details, employer information and career resources.
- Job seeker / employer registration screens.
- Supabase client integration.
- Initial PostgreSQL schema and row-level security policies.
- Express backend foundation for Safaricom Daraja STK Push.
- Environment-variable template.

## Important status

This is a source-code starter and visual/functional foundation, not a deployed production service. It contains demo job cards clearly marked as illustrative. Live authentication, database operations, M-Pesa payment confirmation, CV storage, admin moderation, and employer posting require configuration and further integration/testing.

The included Daraja callback is intentionally NOT sufficient to activate accounts. Before production, implement server-side Supabase authentication, pending-payment records, callback validation, idempotency, receipt matching, and account activation using a server-only Supabase service role key. Never expose that key or Daraja secrets in frontend variables.

## Local development

1. Install Node.js 20 or later.
2. Extract this project.
3. Copy `.env.example` to `.env`.
4. Create a Supabase project and add its URL and anon key to `.env`.
5. Run `supabase/schema.sql` in the Supabase SQL Editor.
6. Install packages:

   ```bash
   npm install
   ```

7. Start the website:

   ```bash
   npm run dev
   ```

8. In another terminal, start the API:

   ```bash
   npm run server
   ```

The site opens at `http://localhost:5173`; API health is at `http://localhost:4242/api/health`.

## Supabase setup notes

- Enable email/password authentication.
- Configure email confirmation and redirect URLs.
- Create a private Storage bucket called `private-cvs`.
- Add storage policies so users can only read/write their own CV folder.
- Provision administrator access only through a trusted server-side process.
- Complete employer profile creation and verification workflow before publishing.

## M-Pesa setup

Use Safaricom Daraja credentials in the server `.env` only. Start in sandbox. Configure a publicly reachable HTTPS callback URL. Production use requires a properly registered business/merchant arrangement and Safaricom approval.

The API sample initiates an STK Push when configured, but does not yet persist pending transactions or safely reconcile callbacks to user accounts. Keep payments disabled until that workflow is completed and tested.

## Deployment

Deploy the frontend and API as separate services, or use a single Node web service with a production static build. Set environment variables in the hosting provider dashboard. Configure Supabase Auth redirect URLs and Daraja callback URLs to the final HTTPS domain.

## Before public launch

- Complete payment ledger and verified callback processing.
- Complete CV upload/download permissions.
- Complete employer company profile and job posting forms.
- Complete admin moderation dashboard and first-admin provisioning.
- Add password reset, email verification and notification flows.
- Add privacy notice, terms, fee/refund policy and support contact.
- Conduct security, accessibility, mobile and payment testing.
- Confirm Kenyan data protection and employment-agency regulatory obligations with qualified advisers.
