# mouStache roadmap

Agreed in a design interview on 2026-12-02. Solo, part-time. Free-first, then a small paid Pro tier.

## Positioning
- **Pitch:** a clipboard workbench for developers. Capture, transform, reuse, organize.
- **Promise:** local-only. No account, no in-app analytics. Your clipboard never leaves your device.
- **Audience:** developers and technical power users.
- **Trust:** the code is public (open-core / source-available) so the privacy claim can be checked.

## Principles
- Never cap or paywall a user's own local data or the manual basics.
- Pro sells automation and sync, not access to your own stuff.
- Prefer additive, reversible changes. No data rewrites.
- No server we have to run. Sync is file-based. Licensing goes through a merchant of record.
- Extension and desktop app ship each feature together (shared panel code).

## Milestones

### M1 - Transformations + more browsers
- "Copy as..." menu on each card, non-destructive: prettify/minify JSON, change case, strip formatting, trim, sort and dedupe lines, base64, URL-encode. All local.
- Edge and Firefox builds (WXT targets).
- macOS desktop build investigated.

### M2 - Snippets, then public launch (free)
- Snippets in their own `snippets` table (Dexie version 2, additive). Used from the panel and command palette (search, Enter, copy or paste).
- Export format v2 (items, snippets, projects). The importer still reads v1. A round-trip test is required.
- Delete all, Clear history and age-based cleanup touch captured items only, never snippets or projects.
- Launch: Chrome Web Store listing, landing page with the existing launch film, Show HN, Product Hunt, relevant subreddits.

### M3 - Workspaces + Pro
- `projects` table plus an optional indexed `projectId` on items. Existing items stay "Unfiled". One active project receives new captures, switchable from the header.
- Pro (one-time license, about $20-30, sold via a merchant of record such as Lemon Squeezy or Paddle; one online activation, then offline with a long grace period):
  - custom and chained transforms
  - snippets with variables (date, clipboard, field prompts)
  - auto-filing rules for workspaces
  - file-based sync (encrypted vault file in a folder the user picks)

## Explicitly not building (for now)
- Mobile apps.
- A hosted sync service or user accounts.
- Typed-abbreviation expansion in web pages (needs invasive permissions; revisit as an opt-in later).
- In-app analytics or telemetry. Success is read from store stats, landing-page analytics and GitHub stars.
- Capping free history.

## Risks to watch
- Chrome Web Store review of any new permission; keep permissions minimal and explained.
- Dexie schema upgrade across extension contexts (the `versionchange` handler exists in `lib/db.ts`); test the v1 to v2 upgrade with real data.
- Support load from a free user base; keep docs and an issue template ready before the M2 launch.
- Secret handling: transforms and snippets must respect the existing secret-skipping rules.
