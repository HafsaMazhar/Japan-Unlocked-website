# JapanUnlocked

Full build: Next.js 15 + PostgreSQL + Prisma + Supabase, per
`JapanUnlocked_Fullstack_Student_Guide` and `JapanUnlocked_CMS_Backend_Spec_Layer5.md`.

## Get it running

```bash
cd japanunlocked
npm install
cp .env.example .env
# fill in DATABASE_URL at minimum; SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY
# only needed if you want Media Library uploads to work

npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed        # sample data — 2 destinations, rail data, tourist
                           # tax rules, ryokan, forecasts, etc.
npm run dev
```

Visit `http://localhost:3000` for the public site, `/admin/login` for the CMS
(seeded login: `admin@japanunlocked.com` / `changeme123` — change this).

## What's real vs. what's a documented gap

**Real and working:**
- Full Prisma schema, transcribed field-for-field from the Layer 5 spec
- Every API route from spec §3 — auth, pages/blocks, media (Supabase Storage), destinations (+ neighbourhoods/highlights), all ~19 reference-data entities, newsletter, versioning + rollback, sitemap/robots
- **Admin auth is enforced** — `middleware.ts` redirects unauthenticated visitors away from any `/admin/*` page, and every write endpoint (`POST`/`PUT`/`DELETE`) checks the session cookie server-side and returns 401 if missing. Public `GET` routes (tools, destinations, etc.) stay open, as they should.
- Full admin CMS — every module from spec §4, built on one generic `AdminEntityTable` component plus a few custom screens (media, users, newsletter, version history, pages)
- Public site — homepage, tools index, about (live from DB), newsletter signup (with honeypot), destinations hub + detail
- All 22 tools, each reading from its real database table through its API route

**Documented gaps, not invented:**
- **No public-site mockup was supplied** — only the admin dashboard's `<style>` block. `SiteHeader`/`SiteFooter`/`FlipValue`/tool pages use the *same real design tokens* (colors, fonts, radii) but an original layout, since your instructor confirmed design is at my discretion when no mockup exists. If you get the actual homepage/tool mockups later, send them and I'll match the real markup instead.
- **22 tools, not 24** — I could only confidently map 22 to the spec's entity table and the filenames visible in your screenshot. If 2 more mockups exist that I haven't seen, send them and I'll add those.
- **Version snapshotting isn't wired into every update route** — the rollback API works, but only a few entities' update handlers actually *write* a `ContentVersion` row yet (see `ENTITY_DELEGATES` in `/api/versions/.../rollback/.../route.ts`).
- **Price Surge Calculator uses a documented heuristic**, not real observed pricing data — flagged clearly in the tool's own description text.
- **Rate-limiting on newsletter signup is still a TODO** (honeypot is in place, rate-limiting isn't).
- **Currency rates are manual admin entry**, per spec Gaps §5.4's default — swap for a live FX API if that gets confirmed.
- Legal/utility pages (Privacy, Terms, Affiliate Disclosure, Editorial Policy, Contact) aren't designed — footer links point at `/about` as a placeholder.

## Open decisions still waiting on the project owner (spec's own §5 Gaps)

1. Single admin role vs. junior/senior editor split
2. Tool page copy — CMS-editable or code-owned
3. Currency: manual vs. live FX API
4. Confirm Itinerary Builder stays template-based (it does, currently)
5. About page stats — hand-typed vs. auto-computed
6. Legal/utility pages — need design + copy
7. Neighbourhood data — confirmed single source of truth (destinations ↔ Neighbourhood Matcher) ✅ already built this way
8. Cookie consent — geo-conditional or shown to everyone
9. Confirm Next.js/Prisma/Postgres/Supabase stack is approved
