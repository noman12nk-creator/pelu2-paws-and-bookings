<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All site copy, business details and placeholder flags live in `src/lib/site-content.ts`; sections read from it. Why: the owner's real details replace placeholders in one place.
- Unverified business claims render with `PlaceholderTag`; never publish them as fact. Why: the brief forbids invented amenities, prices, hours, policies or reviews.
- Multi-page site: each of Home, Services, Suites & Pricing, Reviews, About, FAQ and Contact & Booking is its own route file with its own head(); header and footer live in `__root.tsx`. Never fold pages back into hash sections of one page. Why: the user requires a genuine multi-page website.
- `/contact?service=<name>` pre-selects the inquiry form's service. Why: service buttons carry the visitor's choice into the form.
- Booking inquiries: validated by `src/lib/booking-schema.ts`, stored in `booking_inquiries` from `src/lib/booking.functions.ts` (service role, no public access), then `notifyOwner`. Why: every inquiry must reach the owner.
