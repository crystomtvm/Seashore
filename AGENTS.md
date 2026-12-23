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
- Stays load from the `resort_packages` table with `SEED_PACKAGES` in src/lib/resort-data.ts as instant fallback; keep both in sync. Why: page must never show empty/loading state.
- Pricing logic lives only in src/lib/pricing.ts (tested in src/test/pricing.test.ts). Why: single source for drawer, message and tests.
- Client UI state (bag, carousel, filters) is one zustand store, persisted with skipHydration and rehydrated in useEffect. Why: avoids SSR hydration mismatch.
- Leaflet is imported only via React.lazy inside ClientOnly. Why: it touches window at import.
- Booking inserts fall back to localStorage `seashore_booking_inquiries`; never block WhatsApp on a DB failure.
- Shared navigation, footer, enquiry drawer and hydration live in the root SiteFrame; leaf pages render their content only. Why: consistent navigation and booking access on every page.
- The enquiry catalog projects legacy room rows into the confirmed cottage and unpriced tour, without changing reference tariffs. Why: unconfirmed property types and prices must not be advertised as fact.
- Unpriced enquiry items have pricePending and are excluded from numeric estimates; bookingMessage states that exclusion. Why: an unknown tariff must never appear as free.
- Reel links are explicit source URLs in enquiry-catalog; do not infer post IDs from media slots or claim independent verification. Why: archive slots are not embeddable Instagram URLs.
- Hero background animation is independent of the stay carousel and has pause/manual controls and reduced-motion support. Why: motion must not change a guest's selected stay.
