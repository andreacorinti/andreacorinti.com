---
layout: posteng
title: "My Eleventy Blog on the AT Protocol with Standard.site"
subtitle: "records, verification and a homemade record key, with zero dependencies"
sommario: "My English posts now also exist as Standard.site records on the AT Protocol, so Bluesky can show them with a richer preview: no new platform, the blog stays on Eleventy and Netlify, and the whole thing is a small homemade Netlify plugin."
immagine: /img/standard-site-eleventy/bluesky-butterfly.jpg
tags: ["internet"]
date: 2026-12-05
lang: en-US
bluesky: ""
fediverse: ""
---

<!-- DA FARE prima del push:
     - screenshot dell'anteprima su Bluesky (un post nuovo che linka un articolo con il record) nella sezione finale;
     - screenshot dei tre articoli sull'account bridged, dal tuo Mastodon, nella sezione su Bridgy Fed;
     - intro e conclusione: riscrivile come vuoi;
     - dopo averlo postato su Bluesky, compilare `bluesky:`. -->

<small>_cover image: the [Bluesky butterfly](https://commons.wikimedia.org/wiki/File:Bluesky_butterfly-logo.svg), public domain, on a sky gradient_</small>

In [the teal.fm post](/posts/from-lastfm-to-tealfm/) I promised I'd come back to the AT Protocol, and well, I kind of did, just not the way I expected: this time it's the blog itself that went for a walk in the _Atmosphere_, or at least its English half...

The tip came from [Ewan Croft](https://ewancroft.uk/), who replied to my teal.fm thread suggesting a Standard.site service like Leaflet: I'm way too attached to my 11ty setup to move, but it turned out I didn't need to, so thanks to him for the pointer.

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:ofrbh253gwicbkc5nktqepol/app.bsky.feed.post/3n3r4f6ht3c2y" data-bluesky-cid="bafyreifvgewwit3mn7njxs7iqljon244mqhtviskskbgh22drl6qb4gjke"><p lang="en">by the way if you want to go all the way you could use any @standard.site service like @leaflet.pub which I use for my blog.</p>&mdash; <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol?ref_src=embed">ewan (@ewancroft.uk)</a> <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol/post/3n3r4f6ht3c2y?ref_src=embed">2026-12-03T10:54:43.365Z</a></blockquote>
<script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>

## What Standard.site is

Put very simply:
on the AT Protocol every account has its own little database (the _repository_, the same one where your Bluesky posts end up), and [Standard.site](https://standard.site) is a shared way to put a blog in there, one **publication** record that describes the blog and one **document** record for every post, a sort of index card with title, date and address of the page.

Why bother? Because since May 27, 2026 [Bluesky shows links to these posts with a richer preview](https://atproto.com/blog/standard-site-bluesky-timeline), with the blog name and the author, and apps like Leaflet or pckt can find them too... and nothing moves, the posts stay right here on Eleventy and Netlify, the records only point at them.

<figure class="post-figure"><img src="/img/standard-site-eleventy/atproto-architecture.png" alt="Diagram of the AT Protocol architecture: users write posts, likes and follows into their PDS (Bluesky-hosted, alternative or self-hosted), the PDSes stream their records to a relay, the relay firehose feeds labelers, feed generators and App Views, which send threads, like counts and custom feeds back to the apps"><figcaption>Where records live and how they travel: every account has its own repository on a PDS, and apps like Bluesky read from there through relays and App Views. Diagram from <a href="https://arxiv.org/abs/2402.03239">Bluesky and the AT Protocol: Usable Decentralized Social Media</a> by Martin Kleppmann, Paul Frazee and others, <a href="https://commons.wikimedia.org/wiki/File:Bluesky%E2%80%93AT_Protocol_federation_architecture.svg">CC BY 4.0</a></figcaption></figure>

## Why English only

On Bluesky I write in English (the whole _split by language_ thing is in [Mastodon, Bluesky and the Language Problem](/posts/mastodon-bluesky-english/)), so there's one publication, **"Andrea Corinti (Xab) – English posts"**, and the Italian posts stay exactly as they are.

New English posts get their record by themselves from December 4, 2026, the older ones only if I flag them, and for now I did it with three: [From Last.fm to teal.fm](/posts/from-lastfm-to-tealfm/), [Dedicember: Arc](/posts/dedicember-for-arc/) and [Bluesky vs Mastodon: My First Week Going All In](/posts/bluesky-first-week-fediverse/).

## Picking the tool

There are already a couple of ready-made options, an [Eleventy plugin](https://github.com/aitorres/eleventy-plugin-standard-site) and [Sequoia](https://sequoia.pub), and both work, _but_ the first one publishes on every build (even when I'm just testing on my PC) and the second brings fourteen packages and wants to commit stuff back into my posts every time...

So I wrote my own, without dependencies: it's a small Netlify plugin, like the [IndexNow](https://www.indexnow.org/) one I already had, that talks directly to my Bluesky server, and that I can understand just by reading it (which for me matters a lot more than saving ten lines).

## The record key problem

Here's where it got interesting.

Every record has a key, the last bit of its address, and my first idea was to use the post slug... except Standard.site wants a **TID**, a 13 character code that is basically a timestamp, so no slugs. Letting the server choose it wasn't great either, because the address must already be in the page when the site is built, before the record even exists.

The trick:
**I calculate the TID from the post itself**, using its date plus a few digits taken from its address, so the same post always gets the same key. The site knows the address in advance, and when I edit a post the record gets updated instead of duplicated, without having to remember anything anywhere.

Before writing anything for real I checked all of it dry, format, uniqueness on all 26 English posts, and even decoding a real Bluesky key to see that it gave back the right date (it did!). The only catch is that changing the date or slug of a published post changes the key too, so there's an optional field to pin the old one.

## How it's wired

The site adds two things, as the spec asks:
a tiny file at `/.well-known/site.standard.publication` with the address of the publication, and in the `<head>` of every post with a record a tag like this one:

```html
<link rel="site.standard.document" href="at://did:plc:pftjufgriyqcvqys2av3q3o6/site.standard.document/3n3pxshpkxili">
```

That's how Bluesky checks that blog and records belong to the same person. Then, after the deploy, the plugin writes the records, but only on the real production deploy (no previews, no local builds), with an app password saved on Netlify and never in the repo, only for what's new or changed, and without ever deleting anything. If something goes wrong it's just a warning and the site goes online anyway.

Locally there's a dry run that shows what would happen, without touching a thing:

```sh
npm run build
npm run standard-site:dry
```

<figure class="post-figure"><img src="/img/standard-site-eleventy/pdsls-publication.png" alt="The publication record seen in PDSls: name Andrea Corinti (Xab) – English posts, the description, my avatar as icon, showInDiscover set to true and url https://www.andreacorinti.com"><figcaption>The publication record, as <a href="https://pdsls.dev/at://did:plc:pftjufgriyqcvqys2av3q3o6/site.standard.publication/3n3u7meczle23">PDSls</a> shows it (and yes, that's my big face)</figcaption></figure>

## What's inside a record

Title, path, date, the post summary and the categories (in English, since my slugs are in Italian), **no full text**: the post lives here, the record is only a pointer with a bit of context.

```json
{
  "$type": "site.standard.document",
  "site": "at://did:plc:pftjufgriyqcvqys2av3q3o6/site.standard.publication/3n3u7meczle23",
  "path": "/posts/from-lastfm-to-tealfm/",
  "title": "From Last.fm to teal.fm (sort of)",
  "publishedAt": "2026-12-03T00:00:00.000Z",
  "description": "I've been scrobbling on Last.fm for sixteen years, …",
  "tags": ["Music", "Internet & Tech"]
}
```

<figure class="post-figure"><img src="/img/standard-site-eleventy/pdsls-document.png" alt="The document record of the Last.fm post seen in PDSls, record key 3n3pxshpkxili: description, path /posts/from-lastfm-to-tealfm/, publishedAt, site pointing to the publication, tags Music and Internet &amp; Tech, title"><figcaption>And the real one for the Last.fm post, <a href="https://pdsls.dev/at://did:plc:pftjufgriyqcvqys2av3q3o6/site.standard.document/3n3pxshpkxili">on PDSls</a></figcaption></figure>

## Bumps along the way

### Side effect: Bridgy Fed bridges the records too

My Bluesky account is bridged to the fediverse with [Bridgy Fed](https://fed.brid.gy/) (`@andreacorinti.com@bsky.brid.gy`), and Bridgy Fed recently started bridging Standard.site records too, as articles ([A New Social: Long-Form Comes To Bridgy Fed](https://blog.anew.social/long-form-comes-to-bridgy-fed/)), so as soon as the first deploy wrote the three records they showed up there, each one with the original date and just title and summary.

<!-- TODO: screenshot dei tre articoli sull'account bridged, preso dal tuo Mastodon -->

_But._
When I share a new post on Bluesky, whoever follows the bridged account sees it **twice**, once as the article and once as my Bluesky post, and as far as I know it's all or nothing, the only alternative is turning off the bridge entirely...

I kept it as it is: the bridged account is small, seeing the blog posts there is actually useful, and to make the double less redundant my Bluesky post always adds a comment of its own instead of just title and link.

### The leftover file

Eleventy doesn't empty the output folder between local builds, so a file from a test with a fake publication was still sitting there after I removed it from the config (on Netlify it can't happen, it starts from scratch every time, but I lost five minutes wondering why).
## Where things are now

<!-- TODO: screenshot dell'anteprima su Bluesky -->

One publication, three records for the older posts, and this one, which is the first to get its record without any flag, just because it's in English and came after December 4.

<!-- Conclusione: la scrivi tu -->

## Sources

- [Standard.site](https://standard.site), and its docs on [publications](https://standard.site/docs/lexicons/publication/), [documents](https://standard.site/docs/lexicons/document/) and [verification](https://standard.site/docs/verification/)
- [Standard.site links in the Bluesky timeline](https://atproto.com/blog/standard-site-bluesky-timeline), on atproto.com
- [eleventy-plugin-standard-site](https://github.com/aitorres/eleventy-plugin-standard-site)
- [Sequoia](https://sequoia.pub)
- A New Social, [Long-Form Comes To Bridgy Fed](https://blog.anew.social/long-form-comes-to-bridgy-fed/)
- brennan.day, [Publishing My Eleventy Blog to the ATmosphere with Standard.site](https://brennan.day/publishing-my-eleventy-blog-to-the-atmosphere-with-standard-site/)
- rednafi.com, [Putting this blog on ATProto with standard.site](https://rednafi.com/misc/standard-site/)
