---
schemaPerson: true
avatar: img/avatar3.jpg
layout: home.njk
sommario: "La casa digitale di Andrea Corinti (Xab), freelance di contenuti e supporto e-learning e Italian Web World Citizen: blog, progetti e link sparsi, come se fossimo nel 2003."
lang: it-IT
---

{#- Il giardino di notte: striscia tagliata ai lati (gardenight2-striscia.*),
    che sfuma nel fondo. Chi non ha chiesto di ridurre il movimento riceve la
    versione animata che fa un solo giro (1,5 s, poi resta ferma sull'ultimo
    fotogramma, uguale alla statica): sotto i 5 secondi WCAG 2.2.2 non chiede
    il pulsante pausa. La foto del benvenuto si appoggia sul bordo in basso. #}
<div class="home-hero">
<picture class="home-hero__garden"><source media="(prefers-reduced-motion: no-preference)" srcset="/img/gardenight2-once.webp" type="image/webp"><source srcset="/img/gardenight2-striscia.webp" type="image/webp"><img src="/img/gardenight2-striscia.jpg" alt="" width="560" height="223" decoding="async"></picture>
<div class="home-intro">
<img class="home-intro__avatar" src="/img/avatar3-192.jpg" alt="Io con occhiali da sole a specchio, davanti allo Zappeion di Atene" width="96" height="96" decoding="async">
<div class="home-intro__text">
<p>Benvenuti nella mia casa digitale! Sono <a href="/about/">Andrea Corinti</a> e qui archivio quello che scrivo e combino in giro per la rete, come se fossimo nel 2003.</p>
<p class="tdbc-ink--gray" lang="en"><small>Mostly writing in Italian around here. English readers: <a href="/en/about/" hreflang="en">here's who I am</a> and <a href="/categoria/english-0/">what I write in English</a>.</small></p>
</div>
</div>
</div>

Questi, per esempio, sono gli ultimi post del mio blog (ce ne sono {{ collections.relatedPool | length }} in tutto!):{# conteggio in build: tutti i post pubblicati, italiani e inglesi (anche le traduzioni), bozze escluse #}

{%- set latest = collections.latestPost | first -%}
{%- set latestEn = latest.data.lang and latest.data.lang.startsWith('en') %}

{#- categoria = primo tag che non sia "english" (in Nunjucks un set dentro un for non esce dal ciclo) #}
{%- set latestCat = latest.data.tags | reject("equalto", "english") | first %}
{%- if not categorie[latestCat] %}{% set latestCat = '' %}{% endif %}

{#- stessa card degli archivi (_postcard.scss), in versione orizzontale #}
<ul class="post-grid post-grid--featured">
<li class="post-card post-card--featured{% if latestCat %} cat-btn--{{ latestCat }}{% endif %}"{% if latestEn %} lang="en"{% endif %}>
<div class="post-card__media" style="view-transition-name: {{ latest.fileSlug | vtName }}">{% cardImage latest.data.immagine, latest.data.title, true %}{% if latestEn %}<span class="post-card__flag" lang="en"><span aria-hidden="true">🇬🇧</span>English</span>{% endif %}</div>
<div class="post-card__body">
<div class="post-card__meta">{% if latestCat %}<span class="post-card__cat">{{ categorie[latestCat] }}</span>{% endif %}<time>{% if latestEn %}{{ latest.data.date | dateDisplay('en-US') }}{% else %}{{ latest.data.date | dateDisplay }}{% endif %}</time></div>
<h2 class="post-card__title"><a href="{{ latest.url }}"{% if latestEn %} hreflang="en"{% endif %}>{{ latest.data.title }}</a></h2>
<p class="post-card__summary">{{ latest.data.sommario }}</p>
{%- set latestTrad = latest.data.translation | traduzioneInglese %}{% if latestTrad %}
<a class="post-card__also" href="{{ latestTrad }}" hreflang="en" lang="en"><span aria-hidden="true">🇬🇧</span> Also in English</a>{% endif %}
</div>
</li>
</ul>
{#- i tre post precedenti: niente immagine né JS, solo categoria, data,
    titolo e una riga di sommario (_postcard.scss, .home-more) #}
<ul class="home-more">
{%- for post in collections.latestPost.slice(1, 4) %}
{%- set postEn = post.data.lang and post.data.lang.startsWith('en') %}
{%- set postCat = post.data.tags | reject("equalto", "english") | first %}
{%- if not categorie[postCat] %}{% set postCat = '' %}{% endif %}
<li class="home-more__item{% if postCat %} cat-btn--{{ postCat }}{% endif %}"{% if postEn %} lang="en"{% endif %}>
<div class="post-card__meta">{% if postEn %}<span class="post-card__flag home-more__flag" lang="en"><span aria-hidden="true">🇬🇧</span>English</span>{% endif %}{% if postCat %}<span class="post-card__cat">{{ categorie[postCat] }}</span>{% endif %}<time datetime="{{ post.date | htmlDateString }}">{% if postEn %}{{ post.data.date | dateDisplay('en-US') }}{% else %}{{ post.data.date | dateDisplay }}{% endif %}</time></div>
<h2 class="home-more__title"><a href="{{ post.url }}"{% if postEn %} hreflang="en"{% endif %}>{{ post.data.title }}</a></h2>
<p class="home-more__summary">{{ post.data.sommario }}</p>
{%- set postTrad = post.data.translation | traduzioneInglese %}{% if postTrad %}
<a class="post-card__also" href="{{ postTrad }}" hreflang="en" lang="en"><span aria-hidden="true">🇬🇧</span> Also in English</a>{% endif %}
</li>
{%- endfor %}
</ul>
<p class="home-more__all"><a class="cat-btn cat-btn--tutti" href="/blog-0/">Tutti i post</a></p>

{% set rssLead = "Per non perdervi i prossimi, seguite" %}{% include 'rss-follow.njk' %}

<section class="home-section" aria-labelledby="home-progetti">
<h2 id="home-progetti" class="home-section__title">Progetti e saggi</h2>
{#- i saggi (copertina intera su fondo del suo colore) e gli esperimenti
    atproto. Giochi Troppo! in italiano è in embargo KDP fino al 1/2/2027:
    finché libri["giochi-troppo"].visibile è falso va la versione inglese. #}
{%- set ts = libri["troppo-social"] -%}
{%- set gt = libri["giochi-troppo"] if libri["giochi-troppo"].visibile else libri["too-much-gaming"] -%}
{%- set gtEn = not libri["giochi-troppo"].visibile %}
<ul class="post-grid home-projects">
<li class="post-card home-projects__card" style="--tdbc-home-cover-bg: {{ ts.colori.fondo }}">
<div class="post-card__media home-projects__media">{% cardImage ts.cover, ts.coverAlt, 9 %}</div>
<div class="post-card__body">
<div class="post-card__meta"><span class="post-card__cat">Saggio</span></div>
<h3 class="post-card__title"><a href="{{ ts.url }}">{{ ts.title }}</a></h3>
<p class="post-card__summary">I social, la nostra dipendenza e l'alternativa del Fediverso: da leggere qui gratis, anche in EPUB.</p>
</div>
</li>
<li class="post-card home-projects__card" style="--tdbc-home-cover-bg: {{ gt.colori.fondo }}"{% if gtEn %} lang="en"{% endif %}>
<div class="post-card__media home-projects__media">{% cardImage gt.cover, gt.coverAlt, 9 %}{% if gtEn %}<span class="post-card__flag" lang="en"><span aria-hidden="true">🇬🇧</span>English</span>{% endif %}</div>
<div class="post-card__body">
<div class="post-card__meta"><span class="post-card__cat">{% if gtEn %}Essay{% else %}Saggio{% endif %}</span></div>
<h3 class="post-card__title"><a href="{{ gt.url }}"{% if gtEn %} hreflang="en"{% endif %}>{{ gt.title }}</a></h3>
<p class="post-card__summary">{% if gtEn %}How much of our lives goes into video games, with three interviews. The Italian edition lands here in February.{% else %}Quante fette di vita dedichiamo al videogioco, con tre interviste: da leggere qui gratis, anche in EPUB.{% endif %}</p>
</div>
</li>
<li class="post-card home-projects__card home-projects__card--photo" style="--tdbc-home-cover-bg: #dbeafe">
<div class="post-card__media home-projects__media">{% cardImage "/img/standard-site-eleventy/bluesky-butterfly.jpg", "La farfalla di Bluesky su fondo azzurro", 9 %}</div>
<div class="post-card__body">
<div class="post-card__meta"><span class="post-card__cat">AT Protocol</span></div>
<h3 class="post-card__title"><a href="/projects/esperimenti-atproto/">Esperimenti atproto</a></h3>
<p class="post-card__summary">Roba piccola fatta per curiosità con il protocollo di Bluesky: tier list, solitari e questo blog su Standard.site.</p>
</div>
</li>
</ul>
<p class="home-more__all"><a class="cat-btn cat-btn--tutti" href="/projects/">Tutti i progetti</a></p>
</section>

<section class="home-section home-net" aria-labelledby="home-rete">
<h2 id="home-rete" class="home-section__title">In giro per la rete</h2>
{% include 'social.njk' %}
<p class="home-net__links">Qui <a href="/bookmarks/"><strong>il mio listone di siti belli</strong></a> (in perpetuo aggiornamento)</p>

{# Badge socio ILS, a sinistra di blogroll.it (markup in _includes/ils-badge.njk),
   poi Pixel Area (SVG in locale, src/img/badges/) e lo stato del deploy.
   L'include deve restare sulla stessa riga del div: una riga vuota lì dentro
   farebbe chiudere a markdown il blocco HTML e incartare i badge in un <p>. #}
<div class="home-badges">{% include 'ils-badge.njk' %}
<a href="https://blogroll.it/" class="home-badges__badge"><img class="home-badges__dark" src="https://blogroll.it/banner-dark.gif" alt="Questo sito è su blogroll.it" width="88" height="31" loading="lazy"><img class="home-badges__light" src="https://blogroll.it/banner.gif" alt="Questo sito è su blogroll.it" width="88" height="31" loading="lazy"></a>
<a href="https://pxlarea.com/x9y1" class="home-badges__badge"><img src="/img/badges/pixel-area.svg" alt="Pixel Area: la mia casella sulla mappa dei blog personali" width="88" height="31" loading="lazy"></a>
<a href="https://app.netlify.com/sites/andreacorinti/deploys" class="home-badges__badge"><img src="https://api.netlify.com/api/v1/badges/2ce83520-1a8d-4e99-b17c-84de26b48a13/deploy-status" alt="Netlify Status" width="118" height="20" loading="lazy"></a>
</div>
</section>
