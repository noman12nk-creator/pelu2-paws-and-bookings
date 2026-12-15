# Pelu2 Dog Club website

Responsive, multi-page business website for Pelu2 Dog Club in Los Angeles. Built with React, TanStack Start/Router, Tailwind CSS, Supabase and Vitest.

## Project status

The `production-hardening` branch contains the current release candidate. It is not production-approved until the deployment environment is configured and a real booking inquiry has been tested end to end.

- Booking inquiries are submitted through a server function and stored in Supabase. Boarding requires at least one night; day care and walking inquiries may cover a single day.
- The public client is not intended to read or write the booking table directly; the server uses the Supabase service-role key.
- Owner notification is attempted after the inquiry is saved. Notification failure does not undo the saved inquiry.
- A booking inquiry is not an availability check or a confirmed reservation. The business must confirm it with the customer.
- Business pricing, suite inventory, and customer testimonials are intentionally not fabricated.

## Local development

Requirements: Bun (recommended) or a compatible Node.js environment.

```sh
git clone https://github.com/noman12nk-creator/pelu2-paws-and-bookings.git
cd pelu2-paws-and-bookings
bun install
bun run dev
```

Quality checks:

```sh
bun run test
bun run lint -- --rule 'prettier/prettier: off'
bun run build
```

## Server environment

Configure secrets in the deployment provider's server-side environment. Never put service-role credentials in client-exposed variables or commit them to Git.

Required for booking persistence:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Owner email notification also requires:

- `LOVABLE_API_KEY`

The email notification integration is a provider-managed service. Confirm that the key is valid for the production project and that the owner notification destination is configured in that provider before launch. A successful form response currently means the inquiry was saved; it does not guarantee that an email notification was delivered.

## Supabase release checklist

1. Confirm the production Supabase project is the intended Pelu2 project.
2. Confirm `public.booking_inquiries` has the columns expected by `src/lib/booking.functions.ts`.
3. Apply and verify the SQL migration at `drizzle/migrations/0000_create_booking_inquiries.sql` using the project's approved Drizzle / database migration process. The repository does not contain a `supabase/migrations/` directory.
4. Verify row-level security is enabled and `anon` / `authenticated` cannot read or write inquiry rows directly. The migration enables RLS and adds a restrictive deny-all policy for those roles; verify the effective grants and policies in the production database.
5. Verify the server-only service role can insert inquiries.
6. Record any dashboard-applied database changes in the project's Drizzle migration history before introducing later schema migrations. Do not blindly re-apply a migration that has already been applied manually.

## Pre-launch acceptance checklist

- [ ] Production server environment variables are configured without exposing secrets to the browser.
- [ ] A real inquiry is saved to the production Supabase table.
- [ ] Invalid dates, past dates, and same-day check-in/check-out are rejected.
- [ ] Owner notification is received and reply-to points to the customer's email.
- [ ] Notification failure is confirmed in server logs during testing; the saved inquiry remains stored even if email delivery fails.
- [ ] Mobile navigation, forms, links, and layouts are checked at narrow and wide viewport sizes.
- [ ] All routes, canonical URLs, page titles, metadata, and structured business data are checked on the deployed domain.
- [ ] 404 and error states are checked.
- [ ] Accessibility basics are checked: keyboard navigation, focus states, labels, validation messages, and contrast.
- [ ] Production build and automated tests pass on the exact release commit.
- [ ] The production domain and social preview image are configured and verified.

## Deployment

The published Lovable URL is currently configured in the site's canonical and metadata values. If deploying to a different domain, update `siteUrl` in `src/lib/site-content.ts` and the page-level canonical / Open Graph URLs before release.

Do not describe the site as accepting confirmed reservations unless availability, capacity, pricing, and confirmation workflows are implemented and verified.
