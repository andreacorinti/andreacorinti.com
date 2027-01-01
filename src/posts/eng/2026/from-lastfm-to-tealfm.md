---
layout: posteng
title: "From Last.fm to teal.fm (sort of)"
subtitle: "sixteen years of listens moving to the AT Protocol"
sommario: "I've been scrobbling on Last.fm for sixteen years, about 140,000 plays: now I'm bringing them to teal.fm too, the AT Protocol scrobbler, with Malachite, Web Scrobbler and Rocksky."
immagine: /img/da-lastfm-a-tealfm/his-masters-voice.jpg
tags: ["musica", "internet"]
date: 2026-12-03
lang: en-US
translation: /posts/da-lastfm-a-tealfm/
bluesky: "https://bsky.app/profile/andreacorinti.com/post/3n3r4bxf7g22g"
fediverse: ""
# Standard.site: post precedente all'attivazione, incluso a mano
standardSite: true
---

<small>_cover image: [His Master's Voice](https://commons.wikimedia.org/wiki/File:His_Master%27s_Voice.jpg) by Francis Barraud, 1898, public domain: Nipper, the first listener in history to get noticed_</small>

If lately I started experimenting quite a lot with the AT Protocol, the usual [Zel](https://bsky.app/profile/matteozel.bsky.social) is to blame, with his contagious enthusiasm for everything that's growing on top of it: apps that go way beyond the mere "Twitter clone" (his blog, for example, lives on [Leaflet](https://zel.leaflet.pub/), which runs right there) and that this time brought me straight into my beloved musical territory.

Because yes, I've been scrobbling on [Last.fm](https://www.last.fm/) for sixteen years (yep, sixteen, I feel old just typing it): about 140,000 plays, so more or less all the music I've listened to since then, Disco del Mese included.

A few days ago I asked on Bluesky how Eurosky and Mu work within the AT Protocol, and if they're basically like Fediverse instances... two people answered: [Ste](https://bsky.app/profile/beiorni.mu.social), with [an article by Dan Abramov](https://overreacted.io/there-are-no-instances-in-atproto/) that explains exactly that, and Ewan Croft, pointing me to [teal.fm](https://teal.fm/). And well, how could I not try it?

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:pftjufgriyqcvqys2av3q3o6/app.bsky.feed.post/3n3pb4udl6c2n" data-bluesky-cid="bafyreicx7mhwehsgvvnex7zwl7eu2t6os75u5a4fzl3erpfcb3ts3i6kxm"><p lang="en">How do Eurosky and Mu work within the AT Protocol? 

Are they similar to Fediverse instances, with separate communities and servers, or is the architecture different?

Not planning to migrate, just curious about how the ecosystem is evolving (Also, Mu makes me think of One Piece 🐒)</p>&mdash; <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6?ref_src=embed">Xab (@andreacorinti.com)</a> <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6/post/3n3pb4udl6c2n?ref_src=embed">2026-12-02T17:14:13.542Z</a></blockquote>

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:ofrbh253gwicbkc5nktqepol/app.bsky.feed.post/3n3pjp67n3222" data-bluesky-cid="bafyreigznymn7rnpj6cyyacgd7ty4pv5ljoeu4dipudv3j4cg6xrgxkpay"><p lang="en">by the way I recommend @teal.fm if you want to move away from Last.fm

teal.fm/start</p>&mdash; <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol?ref_src=embed">ewan (@ewancroft.uk)</a> <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol/post/3n3pjp67n3222?ref_src=embed">2026-12-02T19:47:37.808Z</a></blockquote>
<script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>

<aside class="post-aside" aria-labelledby="atproto-activitypub">
<h2 id="atproto-activitypub">AT Protocol vs ActivityPub, briefly</h2>

- **Fediverse (ActivityPub)**: Mastodon and friends. You sign up on an instance and your account lives in there, then instances pass posts to each other.
- **AT Protocol (Bluesky)**: there are no instances. Your data sits in a personal repository, which a provider can host for you or you can host yourself (and move whenever you like), and apps read from there, a bit like RSS readers used to read blogs.

Bluesky is one of those apps, teal.fm is another: **same account, data that stays yours**.

There's way more to it than this and I'll come back to it in a separate post, promise!

</aside>

## What teal.fm is

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/teal-profilo.png" alt="My teal.fm profile with 10,324 total listens: top artists, tracks and albums of the month, with Opeth on top"><figcaption>My profile on <a href="https://teal.fm/profile/andreacorinti.com">teal.fm</a>, with the import still running</figcaption></figure>

teal.fm is a scrobbler for the _Atmosphere_ (the name for all the apps built on the AT Protocol), but careful: it's not the one listening to your music.

You need a little tracker that sees what you play and saves each listen to your account, the same one you use for Bluesky, where teal.fm then picks it up (and listens are public, same as on Last.fm). The [getting started page](https://teal.fm/start) suggests two of them, [multi-scrobbler](https://github.com/FoxxMD/multi-scrobbler) and [piper](https://github.com/teal-fm/piper), both running on a computer or server you control... and that's where the trouble starts, but we'll get there.

## Bringing sixteen years of history along

First things first, the history: to import your Last.fm scrobbles there's [Malachite](https://malachite.croft.click/), again by Ewan Croft. I tried it with the CSV export from Last.fm and the verdict was 138,979 plays, estimated time almost eighteen hours (!) because the bottleneck is rate limiting, so much that for histories this long Malachite itself recommends the command-line version.

In the end I gave in and got [Last.fm Pro](https://www.last.fm/pro) to go through the API instead of the CSV, but the real turning point was following the advice and switching to the command-line version... which wasn't exactly a walk in the park, let's say.

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:pftjufgriyqcvqys2av3q3o6/app.bsky.feed.post/3n3pjxhabwk2k" data-bluesky-cid="bafyreibpov23mjv6qktec7ogfdrp667airh4r2qtdm3h3cg4igfdmwspx4"><p lang="en">Quick experiment with malachite by @ewancroft.uk  to bring my lastfm scrobbles to @teal.fm buuuutm as the warning rightly says, the csv takes forever (140k scrobbles and 16 years definitely count as a large import I guess 🫠)

Guess I&#39;ll have to get lastfm pro for the api, uff 👺</p>&mdash; <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6?ref_src=embed">Xab (@andreacorinti.com)</a> <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6/post/3n3pjxhabwk2k?ref_src=embed">2026-12-02T19:52:15.703Z</a></blockquote>

### Malachite from the command line

The Malachite CLI lives inside a monorepo, [ewanc26/pkgs](https://github.com/ewanc26/pkgs), so no quick install: I downloaded the repository, enabled pnpm (needed to handle the project's sub-packages) and built everything with `pnpm install` and `pnpm run build`. To avoid installing the command system-wide I went straight into the package folder (`packages/malachite`) and from there I logged in with my Bluesky / Atmosphere account with `pnpm start --oauth-login`, which saves the session locally.

So far so good... then the import of the 134,400 plays still missing blew up with a nice `Maximum call stack size exceeded`: too much stuff for JavaScript's default stack! The fix was to run the compiled executable directly, giving it a bigger stack:

```bash
node --stack-size=65536 dist/index.js -i ~/Scaricati/lastfmstats-XabaCadabra.csv -m sync
```

And then there's the real bottleneck, the write limits of Bluesky's servers: 5,000 points per hour but most of all 35,000 per day, and since every play costs 3 points that's about 11,600 scrobbles a day, so the full import takes a good dozen days: luckily you can stop it whenever you want with a Ctrl+C and pick it up the days after by running the same command again, which with `-m sync` skips the plays already uploaded by itself. A marathon in stages, basically, but at least I can turn off the PC every now and then 😄

With this many scrobbles, the import will keep going for several days: as I write this we're at 7% (yep, you read that right). Once it's done I might update the post here to tell you how long it actually took.

### Update: it's done!

December 31, 2026, just in time to close the year: the import is over! So much for a dozen days, between one stage and the other it took almost a month, but now everything is on teal.fm, from my very first scrobble on March 4, 2010 (_The Curse of Fëanor_ by Blind Guardian, and I'd say it could have gone much worse!) up to today's ones: **141,721 plays**, including the new ones that Rocksky kept mirroring in the meantime.

In the end, by the way, I didn't use only the command line: I did a mix between the local Malachite and [the web one](https://malachite.croft.click/), depending on the moment.

## Mirrored scrobbles (aka: Last.fm plus teal.fm)

The idea was simple: keep sending my plays to Last.fm and, at the same time, to teal.fm too. In practice it turned into a little side quest.

On my Android phone I use [Pano Scrobbler](https://github.com/kawaiiDango/pano-scrobbler), while on PC I've been scrobbling since years with [Web Scrobbler](https://addons.mozilla.org/firefox/addon/web-scrobbler/), the Firefox extension that keeps me company between Bandcamp and YouTube Music and lets you pick exactly which sites to scrobble from. Just to test things I installed Pano Scrobbler on Linux too, but there it sees Firefox as one single app and can't tell websites apart (either you scrobble everything coming out of the browser, or nothing), so I ran right back to good old Web Scrobbler.

Then teal.fm: I looked into multi-scrobbler, which on Linux Mint runs with Node.js even without Docker, but it has to stay always on on my PC to sync the plays... and no thanks, my laptop is not a server (and I don't want it to become one).

In the end I solved it with [Rocksky](https://rocksky.app/), an online service on the AT Protocol that automatically reads my plays from Last.fm (you need a Last.fm API key, which used to be free and now requires the Pro plan... but I already had it for Malachite anyway) and mirrors them to teal.fm, with no servers or apps to keep open: I scrobble to Last.fm like always and the rest goes by itself.

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/scrobble-mirror.svg" alt="Diagram: Firefox with Web Scrobbler and Android with Pano Scrobbler send plays to Last.fm; Rocksky reads them from Last.fm and copies them into my AT Protocol account, where teal.fm reads them"><figcaption>The whole chain: I only scrobble to Last.fm, Rocksky takes care of the rest</figcaption></figure>

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/rocksky-profilo.png" alt="My Rocksky profile, scrobbling since 2 December 2026: the first 8 mirrored scrobbles, with Harvest by Opeth as top track"><figcaption>The first mirrored scrobbles on my <a href="https://rocksky.app/profile/andreacorinti.com">Rocksky</a> profile</figcaption></figure>

All perfect? Not really: already this morning I found the first hiccup, because Rocksky isn't mirroring my very latest plays (the new Týr album, for the record), even though they pop up on Last.fm just fine...

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/lastfm-ascolti-recenti.png" alt="Recent tracks on my Last.fm profile: four songs from the new Týr album in the last twenty minutes, and before that Opeth, Ihsahn and Vulkan from seven hours earlier"><figcaption>On Last.fm the Týr plays are definitely there...</figcaption></figure>

And Rocksky itself tells me it did the check a few minutes ago, with a "watermark" (that is, if I got it right, the point up to which it already read my plays) that is already past the Týr songs: so it saw them, but on my profile the last listen is still the Opeth one from a few hours before... no idea!

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/rocksky-mirror.png" alt="Rocksky settings: mirror enabled, last polled on 3 December 2026 at 08:44:01, watermark at 08:42:30"><figcaption>...and Rocksky's mirror says it's active and up to date</figcaption></figure>

I did have a theory though (and suspect number one was always him, Malachite): to write the plays into my account Rocksky has to go through the same Bluesky write limits that the import was devouring, so maybe it does read the new plays, but when it tries to save them it finds the door closed...

And indeed: I stopped the import and went to ask my server directly (the PDS, where my account lives) how many write points I had left.

To avoid using my real password I created an app password on purpose (on Bluesky: Settings → Privacy and Security → App Passwords), to delete right after, then from the terminal I logged in with it, grabbed the token and the address of my PDS and tried a fake write, an empty post that wouldn't go through anyway, just to read the response headers:

```bash
RESP=$(curl -s -X POST "https://bsky.social/xrpc/com.atproto.server.createSession" \
  -H "Content-Type: application/json" \
  -d '{"identifier": "andreacorinti.com", "password": "xxxx-xxxx-xxxx-xxxx"}')

TOKEN=$(echo "$RESP" | grep -o '"accessJwt":"[^"]*' | cut -d'"' -f4)
PDS=$(echo "$RESP" | grep -o '"serviceEndpoint":"[^"]*' | cut -d'"' -f4)

curl -i -s -X POST "$PDS/xrpc/com.atproto.repo.createRecord" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"repo": "andreacorinti.com", "collection": "app.bsky.feed.post", "record": {}}' | grep -i "ratelimit"
```

Careful, the login (`createSession`) has a limit of its own, 10 logins per day, so if you get its headers that's not the right number: what matters is the `createRecord` response, which in my case was this:

```text
ratelimit-limit: 35000
ratelimit-remaining: 0
ratelimit-reset: 1796290882
ratelimit-policy: 35000;w=86400
{"error":"RateLimitExceeded","message":"Rate Limit Exceeded"}
```

In short: a cap of 35,000 points in 24 hours (`w=86400`, in seconds), zero points left, and `ratelimit-reset` tells you when it unlocks (you can turn it into a date and time with `date -d @1796290882`). Malachite had eaten the whole daily budget, and not even crumbs were left for Rocksky!

If instead you just want to see how many plays already landed in your account, with no password or terminal, a public AT Protocol explorer like [pdsls.dev](https://pdsls.dev/) is enough: search your handle and open the `fm.teal.feed.play` collection (when I wrote this post it was still called `fm.teal.alpha.feed.play`), where Malachite and Rocksky save the scrobbles.

Moral of the story: from now on I'll stop the import a bit earlier, around 10,000 plays a day, so a few thousand points stay free for Rocksky and for my posts (it's slower, but oh well).

## What about Last.fm?

Last.fm stays, and it has to: it's the source of the whole chain, so I'm not leaving it.

What I still have to decide is whether it's still worth linking it here on the blog, while on Bluesky I'll add the teal.fm link as soon as everything is sorted.

Meanwhile, if you're curious, you can find my listens both on my [teal.fm profile](https://teal.fm/profile/andreacorinti.com) and on my [Rocksky](https://rocksky.app/profile/andreacorinti.com) one.

Thanks to Zel for dragging me into the Atmosphere, to Ste for the answer and the link, to Dan Abramov for the article and to Ewan for Malachite and the tip!

_PS: I wanted to share this post on Bluesky right away, but it greeted me with a nice "Rate Limit Exceeded", for the same reason as Rocksky: no points, no posts (which is kinda funny, let's say). I had to wait for the counter to reset, but in the end [here it is](https://bsky.app/profile/andreacorinti.com/post/3n3r4bxf7g22g)!_
