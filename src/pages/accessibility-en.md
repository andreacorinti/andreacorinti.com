---
layout: page
title: Accessibility statement
description: "How accessible this site is, how I checked it and what to do if something doesn't work"
sommario: "The accessibility statement of andreacorinti.com: target WCAG 2.2 level AA, how it was checked and how to report a problem."
lang: en-US
translation: /accessibilita/
permalink: /en/accessibility/
---

This site is my digital home, and I'd like everyone to be able to walk in without climbing through the window: people using a screen reader, people browsing only with the keyboard, people zooming everything to 200% or simply on a tiny screen with a shaky connection (been there, while moving around Europe).

## Target

The target is **WCAG 2.2 level AA**, the W3C guidelines that are basically the reference point for web accessibility, European and Italian rules included.

## Status

The site is **partially compliant** with WCAG 2.2 level AA: it meets almost all the requirements, but I don't feel like guaranteeing it for every single page (see the known issues below), and then there's third-party content, which is out of my control.

## How I checked it

It's a self-assessment, done on 28 November 2026 on the live version of the site, in both the dark and the light theme:

- **axe-core** (4.14) on every single page of the site, plus **Lighthouse** (12) on the main pages;
- manual checks of color contrast, heading structure, image text alternatives, links, tables and footnotes;
- **keyboard-only** browsing (focus order, focus always visible, "Skip to content" link), 200% zoom and a 320 pixel wide screen;
- a test with the **Orca** screen reader on Linux, with Firefox, on the home page, posts, book chapters and the about pages in Italian and English;
- the downloadable EPUBs of my essays checked with **epubcheck**.

No accessibility widgets or "overlays" (the ones promising to fix everything with a little button): the fixes live directly in the site's code.

## What I fixed

During the check I fixed, among other things:

- a title for every embedded video and post, so a screen reader knows what they are;
- light theme colors and focus indicators that didn't have enough contrast;
- animated GIFs in posts, which can now be hidden, and animations that never stopped;
- code blocks reachable from the keyboard and footnotes with an understandable name;
- text alternatives for the images in my essays, charts and their data included, in the EPUBs too;
- interface text in English on English pages, and no more links opening new tabs without saying so.

## Known issues

The ones I found are fixed, but the blog has more than ten years of posts: I checked every page with the automated tools, but only a sample by hand (with the keyboard and with Orca), so something in the oldest posts might still have slipped through, and that's why I say "partially" until I've gone through all of them

(and if you find one, write me, see below!)

## Third-party content

Some things come from outside and don't depend on me:

- **embedded videos and tracks** (YouTube, Spotify, Bandcamp and similar): the player is theirs, I only add a title to it;
- **comments from the fediverse and Bluesky** at the bottom of posts, and Mastodon, Misskey and Bluesky posts embedded in the text: if someone posts an image without a description, you'll get it like that here too;
- **GIFs hosted on other sites** in older posts: you can hide them with the little button above each one, but the file is still theirs;
- **avatars in the archived comments** of old posts, which are just decorative (the commenter's name is right next to them).

## Reporting a problem

If something doesn't work with your screen reader, with the keyboard or in any other way, write me through the [contact form](/contact/), or send me a message [on Mastodon](https://mastodon.social/@Xabacadabra) or [on Bluesky](https://bsky.app/profile/andreacorinti.com): tell me which page and what happens, and I'll fix it as soon as I can.

## Dates

- Checked: 28 November 2026
- Last update of this page: 28 November 2026
