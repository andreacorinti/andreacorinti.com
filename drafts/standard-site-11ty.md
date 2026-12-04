---
title: "Standard.site on an Eleventy blog (English posts only)"
draft: true
---

<!-- BOZZA: solo passaggi tecnici e fatti. Intro, opinioni e conclusioni le scrivo io.
     Sta fuori da src/, quindi niente build, feed o sitemap. -->

## What we wanted

- English posts also exist as `site.standard.document` records in my AT Protocol repo (the Bluesky account `andreacorinti.com`), pointing at the pages on the site.
- The site stays on Eleventy and Netlify, URLs don't change.
- Since May 27, 2026, Bluesky shows Standard.site links with a richer preview, publication name and author included ([atproto.com](https://atproto.com/blog/standard-site-bluesky-timeline)).
- Rules: no secrets in the repo, records are written only by the production deploy, no external scripts in the pages (just a file in `.well-known` and a `<link>` in the `<head>`).

## Why English only

The site is bilingual, but English and Italian posts all live under `/posts/` (no `/en/`). I write in English on Bluesky, so only English posts get a record, under one publication: "Andrea Corinti (Xab) – English posts". Italian posts get nothing.

English posts are picked with the same rule as the English RSS feed (`feed-en.xml`): files in `src/posts/eng/**`, layout `posteng`.

The publication sits on the domain root (`https://www.andreacorinti.com`, no trailing slash, as the spec asks). That works even with Italian posts on the same domain: verification starts from the document, combines publication `url` + document `path`, then checks `/.well-known/site.standard.publication` and the `<link>` in that page. Pages without a record are simply not involved.

New English posts get a record automatically from the activation date. Older ones only with `standardSite: true` in the front matter.

## Options we compared

| | eleventy-plugin-standard-site | Sequoia | Own script |
|---|---|---|---|
| Auth | handle + password in the 11ty config (no env vars read by the plugin) | `sequoia auth` / OAuth, or `ATP_IDENTIFIER` + `ATP_APP_PASSWORD` in CI | app password in Netlify env vars |
| Runs on | every Eleventy build (`eleventy.after`), dev server included, no dry run | wherever you call `sequoia publish`, has `--dry-run` | Netlify `onSuccess`, production only |
| Edited post | finds the record by `path`, `putRecord` | content hash in `.sequoia-state.json` | `putRecord` on the same key |
| Deleted post | record stays | record stays (not documented) | record stays, logged as orphan |
| AT-URI stored | nowhere, re-lists records every build | state file + `atUri` in front matter | computed from the post |
| Full text | yes by default (`includeTextContent`) | yes by default (`publishContent`) | only the fields we choose |
| Dependencies | 2 | 14, including `@atproto/api` and an OAuth client | 0 |

We went with our own code and no dependencies: a local Netlify build plugin, like the IndexNow one already in the repo, using Node's built-in `fetch` and four XRPC calls (`createSession`, `listRecords`, `putRecord`, `uploadBlob`, the last one only for the publication icon).

## The record key problem

The lexicons say `"key": "tid"` for both `site.standard.document` and `site.standard.publication` (checked on the schema record published by standard.site's DID, `com.atproto.lexicon.schema`). So the slug can't be the record key.

Letting the PDS pick the key (`createRecord`) means the AT-URI exists only after the record is created, but the `<link>` must be in the HTML at build time, and a Netlify build can't commit the URI back into the repo.

Our fix: compute a valid TID from the post itself.

- A TID is 64 bits: first bit zero, 53 bits of microseconds since 1970, 10 bits of "clock id", encoded in sortable base32 (`234567abcdefghijklmnopqrstuvwxyz`), 13 characters.
- Timestamp = post date + 0–999,999 µs taken from a SHA-256 of the post path.
- Clock id = 10 more bits of the same hash.

```js
function tidFor(urlPath, date) {
  const h = crypto.createHash("sha256").update(urlPath).digest();
  const micros = BigInt(date.getTime()) * 1000n + BigInt(h.readUInt32BE(0) % 1000000);
  const clockId = BigInt(h.readUInt16BE(4) & 0x3ff);
  return encodeTid((micros << 10n) | clockId);
}
```

The same post always gets the same key. So the `<link>` is known during the build (identical locally and in production), and a second `putRecord` on that key updates the record instead of creating a duplicate. No state file.

Catch: changing the date or slug of a published post changes the key. For that there's an optional `standardSiteRkey` front matter field that pins it (the build stops if it's not a valid TID).

Checks before the first real write:
- 13 characters, `^[234567abcdefghij][234567abcdefghijklmnopqrstuvwxyz]{12}$`, first bit zero, also re-checked with a separate Python snippet;
- decoding a real Bluesky post rkey (`3n3r4bxf7g22g`) with the same code gives its real date, so the encoding matches;
- all 26 English posts get distinct keys.

## How it's wired

- `src/_data/standardSiteConfig.json`: DID, publication `url`, `publicationUri`, `activeFrom` (activation date).
- `plugins/standard-site/lib.js`: TID, who gets a record, the record itself, XRPC helpers.
- `src/posts/eng/eng.11tydata.js` (was `.json`): computed `standardSiteDoc` (`{ rkey, uri }` or `null`).
- `base.njk`, in the `<head>`:

```njk
{%- if standardSiteDoc %}
<link rel="site.standard.document" href="{{ standardSiteDoc.uri }}">
{%- endif %}
```

- `.eleventy.js`: a `standardSiteDocs` collection, and on `eleventy.after` a manifest written to `.standard-site/manifest.json` (git-ignored, outside the published folder).
- `src/pages/standard-site-publication.njk` outputs `/.well-known/site.standard.publication` with the AT-URI as plain text, same pattern as the existing `/.well-known/me`. Netlify already serves it as `text/plain`, no redirect, no trailing slash. Not generated while `publicationUri` is empty.
- `plugins/standard-site/index.js`, registered in `netlify.toml`:

```toml
[[plugins]]
  package = "./plugins/standard-site"
```

It runs in `onSuccess` and only if `CONTEXT === "production"`. It reads the manifest, validates it, lists the existing records (public read), logs in only if something is new or changed, refuses to write if the session DID isn't mine, and calls `putRecord`. It never deletes: records no post claims anymore are only logged as orphans. Any error is a warning, the build stays green.

## What goes in a document

```json
{
  "$type": "site.standard.document",
  "site": "at://did:plc:…/site.standard.publication/…",
  "path": "/posts/from-lastfm-to-tealfm/",
  "title": "From Last.fm to teal.fm (sort of)",
  "publishedAt": "2026-12-03T00:00:00.000Z",
  "description": "I've been scrobbling on Last.fm for sixteen years, …",
  "tags": ["Music", "Internet & Tech"]
}
```

`description` comes from the summary, `tags` from the site's category labels (the slugs in the front matter are Italian), `updatedAt` only when the post has `updated:`. No full text.

## Commands

```sh
# Netlify env vars (Site configuration → Environment variables):
#   ATP_IDENTIFIER   = andreacorinti.com
#   ATP_APP_PASSWORD = an app password from Bluesky settings, not the account password

npm run standard-site:publication            # shows the publication record
npm run standard-site:publication -- --yes   # creates it (or updates it if one with the same url exists)

npm run build
npm run standard-site:dry                    # TID check + create/update/unchanged vs the PDS, no writes
npm run standard-site:dry -- --json          # same, with the full records
```

The publication: name "Andrea Corinti (Xab) – English posts", the English feed description, the Bluesky avatar as icon (400×400, 32 KB, the spec wants at least 256×256 and under 1 MB), `showInDiscover: true`.

## Problems along the way

- Slug as record key: not valid, the lexicon wants a TID (see above).
- AT-URI needed at build time with no way to commit from Netlify: solved with the computed TID.
- The plugin we looked at publishes on every build, `npm start` included: production-only was a hard requirement.
- Category slugs in the front matter are Italian (`musica`): mapped to the English labels for `tags`.
- Eleventy doesn't empty `public/` between local builds, so a `.well-known` file from a test run stayed there after the config was emptied. Not an issue on Netlify, which builds from scratch.

## Sources

- [Standard.site](https://standard.site), docs: [publication](https://standard.site/docs/lexicons/publication/), [document](https://standard.site/docs/lexicons/document/), [verification](https://standard.site/docs/verification/)
- [Standard.site links in the Bluesky timeline](https://atproto.com/blog/standard-site-bluesky-timeline), atproto.com
- [eleventy-plugin-standard-site](https://github.com/aitorres/eleventy-plugin-standard-site)
- [Sequoia](https://sequoia.pub)
- brennan.day, [Publishing My Eleventy Blog to the ATmosphere with Standard.site](https://brennan.day/publishing-my-eleventy-blog-to-the-atmosphere-with-standard-site/)
- rednafi.com, [Putting this blog on ATProto with standard.site](https://rednafi.com/misc/standard-site/)
