---
layout: posteng
title: "I moved my PDS to Eurosky (and briefly lost all my images)"
subtitle: "Same handle, same followers, data in Germany"
sommario: "I moved my atproto account from Bluesky's server to Eurosky: half an hour of migration, nobody noticed, but my images got left behind and I could only see them thanks to the cache."
seoDescription: "How I migrated my atproto PDS from Bluesky to Eurosky with EU-HAUL, why my images didn't make it, and how I got them back with PDS MOOver."
immagine: /img/migrazione-pds-eurosky/pdsmoover-missing-blobs.png
tags: ["internet"]
date: 2026-12-29
lang: en-US
translation: /posts/migrazione-pds-eurosky/
bluesky: "https://mu.social/profile/andreacorinti.com/post/3n5tco3czes2i"
fediverse: ""
---

Let me say it right away, so we get it out of the way: 

I care about GDPR just the right amount, and on data protection in Europe I think we're quite behind, actually...but whatever, that's a very long talk about my problems and my criticism of the European Union that goes beyond the point (it would deserve a post of its own, but I don't think anyone wants to read it because it would be veeery long) 

and no, I have nothing against the United States, on the contrary...Even if the current administration is trying really hard to make me change my mind 🙂

Call it European curiosity: 

with atproto the PDS, the server where our data lives, should be really ours and movable whenever we want, and I wanted to see if that's true or if it's one of those things that only sound good on paper. 

And [Eurosky](https://eurosky.tech/) (servers in Germany, with the [Modal Foundation](https://eurosky.tech/about), a Dutch non-profit foundation, behind it) looked like the right place to try.

### Before leaving: the check

Since it's not only Bluesky writing on my account but also some stuff of mine (the [plugin that publishes the English posts of this blog on standard.site](/posts/standard-site-eleventy/), [Sky Solitaire](https://andreacorinti.tngl.io/solitaire/) and [Sky Tiers](https://andreacorinti.tngl.io/tierlist/), [my atproto experiments](/en/projects/atproto-experiments/)), before migrating I went through all the code again, because I was looking for one thing only: server addresses written by hand, that after the migration would break everything without even telling me.

The result? 

Nothing!

The plugin and the apps find the server starting from the DID, the identity of the account, so they follow the account wherever it goes, and the only things to redo afterwards were a new app password for the blog and the login on the two apps (moral for whoever builds on atproto: **never hardcode `bsky.social`**, or it's your problem later).

### The migration

Eurosky has a tool made on purpose, [EU-HAUL](https://move.eurosky.tech/): you log in, choose the server, confirm by email, and off you go. My handle `andreacorinti.com` stayed the same since it's on my domain, and in about half an hour everything was done: identity, posts, follows and all the records of the other apps (teal.fm, BookHive, Rocksky, atmochi and my little games), with my followers not noticing anything.

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/eurosky-migrazione-stato.png" alt="Eurosky migration status page, in Italian: status «Download dei tuoi dati» (downloading your data) at 0%, from @andreacorinti.com on bankera.us-west.host.bsky.network to @andreacorinti.com on eurosky.social, «Scaricati: 0 / 602 blob» (downloaded: 0 of 602 blobs). The migration token is blurred"><figcaption>EU-HAUL at work: keep an eye on that «0 / 602 blobs», we'll get back to it...</figcaption></figure>

### The hiccup

_But._

I open [atmochi](https://atmochi.pet/), [Ari Gonzalez](https://bsky.app/profile/kingsloth.arigonzalez.dev)'s app where you take care of a little virtual pet (which is really adorable, congrats!), and my pet, Moguri, is gone: «Could not find blob»... and to think that [Efi](https://bsky.app/profile/effimera.myatproto.social) had even watered my plants (thanks Efi!)

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/atmochi-blob-mancante.png" alt="atmochi with an empty background where the pet should be and the message «Could not find blob» followed by the image code, with a «Reload» button below"><figcaption>Moguri, where are you?</figcaption></figure>

And from there I find out it wasn't only him: all the records had arrived on Eurosky but **not a single image**, so avatar, banner, post pictures, BookHive covers and even the cover of the blog on standard.site.

The sneaky part is that almost everything kept showing anyway, because Bluesky keeps images in cache: without that pet I would have probably noticed weeks later, once the cache expired, with half of my profile full of empty squares... and I couldn't take them back from the old server myself, because there the account gets deactivated (not deleted, luckily!).

### The fix

I wrote to Eurosky's support and they answered in about fifteen minutes, during the holidays, with the solution already in hand... and I say it as someone who works in the field: answering fast and well to someone with a problem is not obvious at all, on the contrary, it's exactly the thing that alone makes the difference between a service I recommend with closed eyes and one I leave behind, so chapeau!

They pointed me to the [Missing Blobs Importer of PDS MOOver](https://pdsmoover.com/missing-blobs): you log in, it finds the images missing on the new server and imports them again from the old one. It took about an hour and got back 602 out of 603.

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/pdsmoover-missing-blobs.png" alt="PDS MOOver «Missing Blobs» page: «Expected blobs: 603 Imported blobs: 602», with an orange warning saying not all the images were imported and to try again, maybe in a few hours, and a «Try again» button"><figcaption>602 out of 603, almost a full house</figcaption></figure>

And the last one? Checking again a bit later, all 603 were on Eurosky, none missing: probably it was already there and didn't need importing, but I didn't figure out exactly why (if you know, enlighten me!)

### What I learned

Migrating your PDS is easy, but not as smooth as people often make you believe, so if you're thinking about it:

- check that your code doesn't have the server address written by hand;
- make a backup first;
- right after the migration check that no images are missing (`com.atproto.repo.listMissingBlobs`), without trusting what you see on Bluesky, which shows them from the cache;
- if they're missing, PDS MOOver gets them back;
- redo your app passwords and the logins on the apps you use.

For the rest everything is like before: same handle, same followers, same apps... only now my data lives in Germany, like my beloved Blind Guardian, so I'm happy and for the occasion I'll listen again to _Lost in the Twilight Hall_ 😌

### Bluesky, Atmosphere, mu and so on

One last thing: the thread where I was telling the migration live (the one below) is also on [mu.social](https://mu.social/profile/andreacorinti.com/post/3n5t3vtjr4k24), Eurosky's app, even if it's exactly the same post you see on Bluesky, because in the end the account is one and the apps to read it are many... and the more I think about it the more I feel like talking about the _Atmosphere_ instead of Bluesky, a bit like we do with Mastodon and the fediverse: I still have to think it through, but meanwhile the first step is done!

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:pftjufgriyqcvqys2av3q3o6/app.bsky.feed.post/3n5t3vtjr4k24" data-bluesky-cid="bafyreicyh3q7weg2ew7vydioee4k7ikyqnodv6zd7qlf2ahdoncksu6vd4"><p lang="en">Moved my atproto account to @eurosky.social today. Identity, handle, posts, follows and all my app records came along fine, followers didn&#x27;t notice a thing. The images, though, didn&#x27;t make it</p>&mdash; <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6?ref_src=embed">Xab (@andreacorinti.com)</a> <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6/post/3n5t3vtjr4k24?ref_src=embed">2026-12-29T16:41:51.314Z</a></blockquote>
<script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>

_A tip for mu.social: make a nice embed to include posts, so I don't have to use Bluesky's one!_
