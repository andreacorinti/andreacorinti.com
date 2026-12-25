const emojiRegex = require("emoji-regex");
const slugify = require("slugify");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const pluginRss = require("@11ty/eleventy-plugin-rss");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const pluginTOC = require('eleventy-plugin-toc');
const { default: Image, generateHTML: generateImageHTML } = require("@11ty/eleventy-img");
const packageVersion = require("./package.json").version;
const filters = require('./src/_11ty/filters');
const standardSite = require("./plugins/standard-site/lib");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPlugin(pluginRss.rssPlugin);
  eleventyConfig.addLiquidFilter("dateToRfc3339", pluginRss.dateToRfc3339);
  eleventyConfig.addLiquidFilter("dateToRfc822", pluginRss.dateToRfc822);
  eleventyConfig.addPlugin(pluginTOC);

  // Caps how many entries the RSS feed emits (feed.njk) — without this the
  // feed grows unbounded with every post ever published (280+ items today).
  eleventyConfig.addFilter("limit", (array, limit) => array.slice(0, limit));

  eleventyConfig.addWatchTarget("./src/sass/");

  // Filtro per formattare la data in HTML (ISO 8601)
  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return dateObj.toISOString().split('T')[0]; // Es: 2025-07-16
  });

  // Filters
  Object.keys(filters).forEach(filterName => {
    eleventyConfig.addFilter(filterName, filters[filterName])
  })

  /* Date */

  eleventyConfig.addFilter("dateDisplay", require("./src/filters/dates.js"));

  /* Ricerca */

  const compareDates = (a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB - dateA; // Ordina dal più recente al più vecchio
  };  

  eleventyConfig.addCollection("searchIndex", function (collection) {
    // Italian posts (year folders), English posts (posts/eng/<year>/), pages and
    // projects. Pages with an English `lang` carry `lang: "en"` so search.js can flag them.
    const posts = collection.getFilteredByGlob([
      "./src/posts/20*/*.md",
      "./src/posts/eng/**/*.md",
      "./src/pages/*.md",
      "./src/posts/progetti/*.md"
    ]).filter((item) => item.data.title); // about/projects non hanno né title né sommario: non potrebbero mai uscire come risultato

    return posts.map(post => ({
      title: post.data.title,
      excerpt: post.data.sommario || "",
      url: post.url,
      ...(String(post.data.lang || "").startsWith("en") ? { lang: "en" } : {}),
    }));
  });

  /* Collezioni */

  // Italian posts live in per-year folders (posts/2013/, posts/2014/, ...);
  // English ones live under posts/eng/, split by year too (posts/eng/2026/,
  // ...), so the two languages stay separate but browse the same way. The
  // year subfolder is only for tidiness: eng.11tydata.js cascades into it
  // and the permalink uses fileSlug, so URLs stay flat (/posts/slug/) and
  // moving a file between years never changes its URL or feed GUID. Every
  // English glob below must be posts/eng/**/*.md (not *.md) to reach the
  // subfolders. Layout (postita/posteng/postesp) still decides
  // which collection a post lands in — it's not inferred from the folder.
  //
  // "blog" backs the RSS feed (declared it-IT), so it stays Italian-only on
  // purpose — an English post must never become the newest item there just
  // because it's the most recently dated file. The homepage teaser uses
  // "latestPost" below instead, which does include English posts.
  eleventyConfig.addCollection("blog", function(collection) {
    return collection.getFilteredByGlob("./src/posts/20*/*.md")
      .filter((item) => item.data.layout === "postita")
      .reverse();
  });
  // Coppie tradotte (post IT e post EN collegati da `translation`): nelle
  // liste miste (home, "Tutti", categorie) compare solo la versione italiana,
  // con l'etichetta "also in English" (filtro traduzioneInglese, post-card.njk);
  // l'inglese resta nella categoria English, nel feed inglese e nei correlati.
  // Si nasconde solo se il gemello italiano è davvero pubblicato.
  const tuttiIPost = (collection) =>
    collection.getFilteredByGlob(["./src/posts/20*/*.md", "./src/posts/eng/**/*.md"])
      .filter((item) => item.data.layout === "postita" || item.data.layout === "posteng");
  let urlInglesiTradotti = new Set();
  const senzaDoppioniInglesi = (posts) => {
    const urlItaliani = new Set(posts.filter((p) => p.data.layout === "postita").map((p) => p.url));
    const doppione = (p) => p.data.layout === "posteng" && p.data.translation && urlItaliani.has(p.data.translation);
    urlInglesiTradotti = new Set(posts.filter(doppione).map((p) => p.url));
    return posts.filter((p) => !doppione(p));
  };
  // url della traduzione inglese di un post italiano, se pubblicata ("" se no)
  // Nome per le View Transitions (transizioni tra pagine, _transitions.scss):
  // la copertina della card (home, archivi) e quella in testa al post hanno lo
  // stesso nome, così il browser la "sposta" da una pagina all'altra. Deve
  // essere un identificatore CSS valido e unico nella pagina: cover-<slug>.
  const vtName = (slug) =>
    "cover-" + String(slug || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  eleventyConfig.addFilter("vtName", vtName);

  eleventyConfig.addFilter("traduzioneInglese", (translation) =>
    translation && urlInglesiTradotti.has(translation) ? translation : "");

  // Pagina "Tutti" (/blog-N/): post italiani + inglesi insieme, i più recenti
  // prima, senza i doppioni tradotti. `blog` resta solo italiano perché
  // alimenta il feed RSS italiano.
  eleventyConfig.addCollection("blogTutti", function(collection) {
    return senzaDoppioniInglesi(tuttiIPost(collection)).sort((a, b) => b.date - a.date);
  });
  // Homepage: ultimi post in entrambe le lingue, senza i doppioni tradotti.
  eleventyConfig.addCollection("latestPost", function(collection) {
    return senzaDoppioniInglesi(tuttiIPost(collection)).sort((a, b) => b.date - a.date);
  });
  // Pagine delle categorie: stessi post del tag, senza i doppioni tradotti
  // (categoria_videogiochi, categoria_musica, …). English resta com'è.
  for (const cat of Object.keys(require("./src/_data/categorie.js"))) {
    if (cat === "english") continue;
    eleventyConfig.addCollection(`categoria_${cat}`, function(collection) {
      const ids = new Set(senzaDoppioniInglesi(tuttiIPost(collection)).map((p) => p.inputPath));
      return collection.getFilteredByTag(cat).filter((p) => ids.has(p.inputPath));
    });
  }
  eleventyConfig.addCollection("blogita", function(collection) {
    return collection.getFilteredByGlob("./src/posts/20*/*.md")
      .filter((item) => item.data.layout === "postita")
      .reverse();
  });
  // English posts live in their own posts/eng/<year>/ folders, so this globs
  // that tree directly instead of filtering the Italian year folders by layout.
  eleventyConfig.addCollection("blogeng", function(collection) {
    return collection.getFilteredByGlob("./src/posts/eng/**/*.md")
      .filter((item) => item.data.layout === "posteng")
      .reverse();
  });
  // Standard.site: i post inglesi che hanno un record site.standard.document
  // (regole in plugins/standard-site/lib.js). Finita la build, l'elenco va in
  // .standard-site/manifest.json, fuori da public/: lo leggono il plugin
  // Netlify (che pubblica solo in produzione) e `npm run standard-site:dry`.
  let standardSiteManifest = null;
  eleventyConfig.addCollection("standardSiteDocs", function(collection) {
    const docs = collection.getFilteredByGlob("./src/posts/eng/**/*.md")
      .map((item) => ({ item, ref: standardSite.documentRef(item.data) }))
      .filter(({ ref }) => ref);
    standardSiteManifest = {
      publicationUri: standardSite.config.publicationUri,
      documents: docs.map(({ item, ref }) => ({ ...ref, record: standardSite.buildRecord(item.data) })),
    };
    return docs.map(({ item }) => item);
  });
  eleventyConfig.on("eleventy.after", () => {
    if (!standardSiteManifest) return;
    const fs = require("fs");
    const path = require("path");
    fs.mkdirSync(path.dirname(standardSite.MANIFEST), { recursive: true });
    fs.writeFileSync(standardSite.MANIFEST, JSON.stringify(standardSiteManifest, null, 2) + "\n");
  });
  eleventyConfig.addCollection("blogesp", function(collection) {
    return collection.getFilteredByGlob("./src/posts/20*/*.md")
      .filter((item) => item.data.layout === "postesp")
      .reverse();
  });
  // Tutti i post pubblicati (italiani, inglesi, spagnoli), i più recenti
  // prima: il serbatoio da cui pescano i "post correlati" in fondo ai post.
  eleventyConfig.addCollection("relatedPool", function(collection) {
    return collection.getFilteredByGlob(["./src/posts/20*/*.md", "./src/posts/eng/**/*.md"])
      .filter((item) => ["postita", "posteng", "postesp"].includes(item.data.layout))
      .sort((a, b) => b.date - a.date);
  });

  // Post correlati (related-posts.njk): stessa lingua (= stesso layout) e
  // stessa categoria, escluso il post corrente. Ordine: prima quelli con più
  // tag in comune (oltre a categoria e "english"), a parità i più recenti.
  // Se il post non ha una categoria (alcuni vecchi post inglesi hanno solo
  // "english") ripiega sui più recenti della stessa lingua.
  eleventyConfig.addFilter("relatedPosts", function(pool, url, tags, layout, max = 3) {
    const categorie = require("./src/_data/categorie.js");
    const own = (tags || []).filter((t) => t !== "english");
    const cat = own.find((t) => categorie[t]);
    const extra = new Set(own.filter((t) => t !== cat));
    return (pool || [])
      .filter((p) => p.url !== url && p.data.layout === layout)
      .filter((p) => !cat || (p.data.tags || []).includes(cat))
      .map((p) => ({ p, score: (p.data.tags || []).filter((t) => extra.has(t)).length }))
      .sort((a, b) => b.score - a.score || b.p.date - a.p.date)
      .slice(0, max)
      .map((x) => x.p);
  });

  // Saggi leggibili sul sito: tutti i capitoli (src/libri/ e src/books/,
  // indici esclusi) in ordine; bookChapters filtra quelli di un libro.
  // Stanno fuori da blog/feed/correlati (che leggono solo src/posts/), ma
  // dentro collections.all, quindi nella sitemap.
  eleventyConfig.addCollection("capitoliLibri", function(collection) {
    return collection.getFilteredByGlob(["./src/libri/**/*.md", "./src/books/**/*.md"])
      .filter((item) => item.data.book && item.data.order)
      .sort((a, b) => a.data.order - b.data.order);
  });
  eleventyConfig.addFilter("bookChapters", (chapters, book) =>
    (chapters || []).filter((c) => c.data.book === book));

  eleventyConfig.addCollection("progetti", function(collection) {
    // le versioni inglesi dei progetti (lang en-*) hanno la loro pagina ma
    // niente card: nella pagina Progetti compare solo l'italiano
    return collection.getFilteredByGlob("./src/posts/progetti/*.md")
      .filter((p) => !String(p.data.lang || "").startsWith("en"))
      .reverse();
  });

  eleventyConfig.addPassthroughCopy("./src/css");
  eleventyConfig.addPassthroughCopy("./src/fonts");
  // i .psd sorgente restano nel repo ma non vanno online (13 MB, nessuna
  // pagina li usa); le opzioni passano a recursive-copy
  eleventyConfig.addPassthroughCopy("./src/img", { filter: ["**/*", "!**/*.psd"] });
  eleventyConfig.addPassthroughCopy("./src/audio");
  // src/video (i video del live Opeth, ~318 MB) resta nel repo ma non va
  // più online: nessuna pagina li usa e consumavano banda Netlify.
  eleventyConfig.addPassthroughCopy("./src/favicon.png");
  // Chiave IndexNow (Bing, Yandex, Seznam…): un .txt nella root che contiene
  // la chiave stessa, serve ai motori per verificare che le notifiche di
  // pagine nuove/modificate arrivino davvero da chi gestisce il sito.
  eleventyConfig.addPassthroughCopy("./src/77b6ed3475014a7298f5e2644ca5e8da.txt");
  eleventyConfig.addPassthroughCopy("./src/js");
  // EPUB scaricabili dei saggi (finiscono in /libri/<libro>/ e /books/<libro>/);
  // quelli dei libri in embargo (_data/libri.js, `visibile`) non escono
  const libri = require("./src/_data/libri.js");
  for (const [id, libro] of Object.entries(libri)) {
    if (id !== "ui" && libro.visibile) eleventyConfig.addPassthroughCopy(`./src${libro.epub}`);
  }

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);
  // "Lv" della scheda personaggio in About (finestra stile Final Fantasy):
  // anni dal 1989 della bio, ricalcolati a ogni build. Ignora il giorno del
  // compleanno, che la bio non dice: per un pezzo dell'anno è avanti di uno.
  eleventyConfig.addShortcode("xabLevel", () => `${new Date().getFullYear() - 1989}`);
  // Impronta del contenuto per il cache-busting (style.css?v=abc123): il CSS
  // può stare in cache un anno (vedi netlify.toml) e cambia indirizzo da solo
  // a ogni modifica. Legge il file compilato in public/ (sass gira prima di
  // eleventy in "npm run build"), altrimenti quello in src/.
  const assetHashes = new Map();
  eleventyConfig.on("eleventy.before", () => assetHashes.clear());
  eleventyConfig.addShortcode("assetHash", (p) => {
    if (!assetHashes.has(p)) {
      const fs = require("fs");
      const file = [`./public${p}`, `./src${p}`].find((f) => fs.existsSync(f));
      const hash = file
        ? require("crypto").createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 10)
        : packageVersion;
      assetHashes.set(p, hash);
    }
    return assetHashes.get(p);
  });
  eleventyConfig.addShortcode("packageVersion", () => `v${packageVersion}`);

  // Post/project hero images are the LCP element on those pages, and were
  // being served at their original size (some 1-4MB) with no width/height
  // — hurting both LCP and CLS. This resizes+converts local images
  // (src="/img/...") to responsive WebP/JPEG at build time via
  // eleventy-img. Hotlinked third-party images (src="http...", the
  // majority across a decade of posts) are left alone: fetching hundreds
  // of old external URLs on every build would be slow and would break the
  // build the moment any one of them goes offline — they just get the
  // eager/high-priority loading hints instead.
  // Immagini dentro i post: ogni <img> locale (/img/..., non già ottimizzata,
  // non svg/gif) diventa un <picture> webp + formato originale a 480/960/1600px,
  // con width/height per evitare salti di layout. Le immagini remote restano
  // come sono (niente download a ogni build); se un file manca, resta l'<img>.
  eleventyConfig.addTransform("ottimizza-immagini-post", async function (content) {
    const out = this.page.outputPath || "";
    // post e saggi (/libri/, /books/): stesse immagini responsive
    if (!out.endsWith(".html") || !/^\/(posts|libri|books)\//.test(this.page.url)) return content;
    const tags = content.match(/<img\b[^>]*>/g) || [];
    for (const tag of new Set(tags)) {
      const m = tag.match(/\ssrc="(\/img\/[^"]+)"/);
      // le WebP animate (-anim.webp, ex GIF convertite) restano come sono:
      // ridimensionarle le appiattirebbe al primo fotogramma
      if (!m || m[1].startsWith("/img/optimized/") || /\.(svg|gif)$|-anim\.webp$/i.test(m[1])) continue;
      const attrs = {};
      for (const [, k, v] of tag.matchAll(/\s([a-zA-Z:-]+)="([^"]*)"/g)) attrs[k] = v;
      try {
        const metadata = await Image(`./src${decodeURI(m[1])}`, {
          widths: [480, 960, 1600],
          formats: ["webp", "auto"],
          outputDir: "./public/img/optimized/",
          urlPath: "/img/optimized/",
        });
        delete attrs.src;
        const html = generateImageHTML(metadata, {
          alt: "",
          ...attrs,
          loading: attrs.loading || "lazy",
          decoding: "async",
          sizes: "(min-width: 820px) 760px, 100vw",
        });
        content = content.split(tag).join(html);
      } catch (e) {
        console.warn(`ottimizza-immagini-post: ${m[1]} lasciata com'è (${e.message})`);
      }
    }
    return content;
  });

  // Accessibilità (verifica WCAG 2.2 AA, novembre 2026): ritocchi all'HTML
  // finale che varrebbero per centinaia di post vecchi, fatti qui una volta
  // per tutte invece che file per file. Lingua dei testi: quella di <html>.
  const titoliIframe = [
    [/youtube(-nocookie)?\.com|youtu\.be/, "Video YouTube", "YouTube video"],
    [/spotify\.com/, "Brano su Spotify", "Spotify player"],
    [/bandcamp\.com/, "Player di Bandcamp", "Bandcamp player"],
    [/misskey/, "Post su Misskey", "Misskey post"],
    [/facebook\.com/, "Post su Facebook", "Facebook post"],
    [/amazon-adsystem\.com/, "Box di Amazon", "Amazon box"],
    [/livellosegreto\.it|mastodon|social\.librem\.one|\/@[^/]+\/\d+\/embed/, "Post Mastodon", "Mastodon post"],
  ];
  // Sei post vecchi hanno spazi nell'URL (es. /posts/nobuo uematsu-con-tiki-show/):
  // gli URL restano quelli, ma negli href interni lo spazio diventa %20, così
  // l'HTML è valido (i browser lo correggevano da soli, i validatori no).
  eleventyConfig.addTransform("spazi-negli-href", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/\shref="(\/[^"]*? [^"]*)"/g, (m, u) => ` href="${u.replace(/ /g, "%20")}"`);
  });

  eleventyConfig.addTransform("accessibilita", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const en = /<html lang="en/.test(content);
    // Iframe senza title (4.1.2): un titolo in base al sito d'origine.
    content = content.replace(/<iframe\b(?![^>]*\stitle=)([^>]*)>/g, (tag, attrs) => {
      const src = (attrs.match(/\ssrc="([^"]*)"/) || [])[1] || "";
      const hit = titoliIframe.find(([re]) => re.test(src));
      let host = "";
      try { host = new URL(src, "https://www.andreacorinti.com").hostname.replace(/^www\./, ""); } catch (e) {}
      const title = hit ? hit[en ? 2 : 1] : (en ? "Embedded content from " : "Contenuto incorporato da ") + host;
      return `<iframe title="${title}"${attrs}>`;
    });
    // Blocchi di codice (2.1.1): con le righe lunghe scorrono in orizzontale,
    // e senza tabindex chi usa solo la tastiera non arriva a leggerne la fine.
    content = content.replace(/<pre\b(?![^>]*\stabindex=)/g, '<pre tabindex="0"');
    // GIF animate nei post (2.2.2): girano all'infinito e senza JavaScript non
    // si possono fermare, ma si possono nascondere. Ogni GIF va in un
    // <details open>: si vede come prima, e il <summary> la chiude e la
    // riapre. Il testo "Nascondi/Mostra" lo scambia il CSS (_typography.scss).
    // Solo nel testo del post (da class="e-content" ai commenti / correlati),
    // non nelle card dei post correlati in fondo, che hanno la loro copertina.
    const inizio = content.indexOf('class="e-content');
    const fine = (() => { const m = content.slice(inizio).search(/<(mastodon|bluesky|fediverse|misskey)-comments|class="related|<\/article>/); return m < 0 ? content.length : inizio + m; })();
    if (/^\/posts\//.test(this.page.url) && inizio >= 0) {
      const prima = content.slice(0, inizio), dopo = content.slice(fine);
      content = content.slice(inizio, fine);
      // GIF e WebP animate (-anim.webp, le GIF pesanti convertite): stesso interruttore
      const gif = '<img\\b[^>]*\\ssrc="[^"]*(?:\\.gif|-anim\\.webp)[^"]*"[^>]*>';
      const box = (x) =>
        `<details open class="gif-toggle"><summary><span class="gif-toggle__hide">${en ? "Hide the GIF" : "Nascondi la GIF"}</span><span class="gif-toggle__show">${en ? "Show the GIF" : "Mostra la GIF"}</span></summary>${x}</details>`;
      // la GIF (o il link che la contiene) da sola in un paragrafo: il
      // <details> prende il posto del <p>, che non può contenerlo
      content = content.replace(new RegExp(`<p>\\s*((?:<a\\b[^>]*>\\s*)?${gif}(?:\\s*</a>)?)\\s*</p>`, "gi"), (m, x) => box(x));
      // GIF in mezzo ad altro testo: si avvolge solo l'immagine
      content = content.replace(new RegExp(`(<details open class="gif-toggle">[\\s\\S]*?</details>)|(${gif})`, "gi"), (m, done, img) => done || box(img));
      content = prima + content + dopo;
    }
    return content;
  });

  // Miniatura delle card del blog (archivi + home). Le immagini locali
  // diventano webp/jpeg da 480/800px (una card non supera ~400px di
  // larghezza), le esterne restano così ma in lazy-load: il riquadro a
  // rapporto fisso in _postcard.scss le uniforma comunque tutte.
  // `eager` (numero o booleano): le prime card non vanno in lazy-load.
  eleventyConfig.addAsyncShortcode("cardImage", async function (src, alt, eager) {
    // Mai una stringa vuota: le card stanno in pagine .md, e una riga vuota
    // chiude il blocco HTML per markdown-it, che poi butta un <p></p> nella
    // griglia (cella fantasma accanto a un post senza immagine). Lo span
    // vuoto tiene la riga "piena"; il riquadro a righe resta quello di .post-card__media.
    if (!src) return '<span class="post-card__noimg" aria-hidden="true"></span>';
    const isEager = eager === true || (typeof eager === "number" && eager <= 2);
    const attrs = {
      alt: alt || "",
      class: "post-card__img",
      loading: isEager ? "eager" : "lazy",
      decoding: "async",
    };
    // `true` lo passa solo la card in evidenza della home: è quasi sempre
    // l'elemento LCP su mobile, quindi va scaricata prima di tutto il resto.
    if (eager === true) attrs.fetchpriority = "high";
    const plainImg = () =>
      `<img src="${src}" ${Object.entries(attrs)
        .map(([key, value]) => `${key}="${String(value).replace(/"/g, "&quot;")}"`)
        .join(" ")}>`;

    if (/^https?:\/\//.test(src)) return plainImg();

    try {
      const metadata = await Image(`./src${src}`, {
        widths: [480, 800],
        formats: ["webp", "jpeg"],
        outputDir: "./public/img/optimized/",
        urlPath: "/img/optimized/",
      });
      return generateImageHTML(metadata, {
        ...attrs,
        sizes: "(min-width: 1100px) 360px, (min-width: 700px) 45vw, 100vw",
      });
    } catch (e) {
      console.warn(`cardImage: could not process ${src}: ${e.message}`);
      return plainImg();
    }
  });

  eleventyConfig.addAsyncShortcode("heroImage", async function (src, alt) {
    if (!src) return "";

    const commonAttrs = {
      alt,
      title: alt,
      itemprop: "image",
      loading: "eager",
      fetchpriority: "high",
      decoding: "async",
    };
    // stessa copertina della card che ha portato qui (vedi vtName)
    if (this.page && this.page.fileSlug) commonAttrs.style = `view-transition-name: ${vtName(this.page.fileSlug)}`;

    const plainImg = () =>
      `<img src="${src}" ${Object.entries(commonAttrs)
        .map(([key, value]) => `${key}="${value}"`)
        .join(" ")}>`;

    if (/^https?:\/\//.test(src)) {
      return plainImg();
    }

    try {
      const metadata = await Image(`./src${src}`, {
        widths: [400, 800, 1200, null],
        formats: ["webp", "jpeg"],
        outputDir: "./public/img/optimized/",
        urlPath: "/img/optimized/",
      });

      return generateImageHTML(metadata, {
        ...commonAttrs,
        sizes: "(min-width: 800px) 800px, 100vw",
      });
    } catch (e) {
      console.warn(`heroImage: could not process ${src}: ${e.message}`);
      return plainImg();
    }
  });

  // Curriculum (resume.njk): il contenuto diviso in due gruppi, una sola
  // volta nell'HTML. side = le sezioni (id dei titoli ###) della colonna
  // laterale, nell'ordine dato; main = tutte le altre, nell'ordine del testo,
  // così una sezione nuova non sparisce mai. Gli id restano: le ancore
  // #--work-experience ecc. continuano a funzionare.
  eleventyConfig.addFilter("resumeColumns", (html, sideIds) => {
    const side = Array.isArray(sideIds) ? sideIds : [];
    const sections = [];
    let intro = "";
    (html || "").split(/(?=<h3 id="[^"]*")/).forEach((chunk) => {
      const match = chunk.match(/^<h3 id="([^"]*)"/);
      if (match) sections.push({ id: match[1], html: chunk });
      else intro += chunk;
    });
    return {
      side: side.map((id) => (sections.find((x) => x.id === id) || {}).html || "").join("\n"),
      main: intro + sections.filter((x) => !side.includes(x.id)).map((x) => x.html).join("\n"),
    };
  });

  eleventyConfig.addFilter("slug", (str) => {
    if (!str) {
      return;
    }

    const regex = emojiRegex();
    // Remove Emoji first
    let string = str.replace(regex, "");

    return slugify(string, {
      lower: true,
      replacement: "-",
      remove: /[*+~·,()'"`´%!?¿:@\/]/g,
    });
  });

  /* Note */

  let markdownItFootnote = require("markdown-it-footnote");

  /* Markdown Overrides */
  let markdownLibrary = markdownIt({
    html: true,
  }).use(markdownItAnchor, {
    // Nuova API (markdown-it-anchor >= 8). ariaHidden = linkInsideHeader con
    // aria-hidden="true": il titolo si legge già da solo, il "#" serve solo
    // a chi vuole copiare il link. tabindex="-1" sul link perché un elemento
    // aria-hidden non deve restare raggiungibile da tastiera. Risultato:
    // <h2 id="x" tabindex="-1">Testo<a class="tdbc-anchor" href="#x"
    // aria-hidden="true" tabindex="-1">#</a></h2>; il "#" compare solo con
    // hover o focus del titolo (_utilities.scss). Gli id li decide `slugify`
    // qui sotto: non cambiano.
    permalink: markdownItAnchor.permalink.ariaHidden({
      class: "tdbc-anchor",
      symbol: "#",
      space: false,
      placement: "after",
      renderAttrs: () => ({ tabindex: "-1" }),
    }),
    level: [1, 2, 3],
    slugify: (s) =>
      s
        .trim()
        .toLowerCase()
        .replace(/[\s+~\/]/g, "-")
        .replace(/[().`,%·'"!?¿:@*]/g, ""),
  }).use(markdownItFootnote);

  // Note a piè di pagina leggibili da un lettore di schermo (WCAG 2.4.4): il
  // rimando a vista resta "[1]" e il ritorno "↩︎", ma con un nome che dice
  // cosa sono. Lingua: `lang` della pagina, che Eleventy passa come env.
  const testiNote = {
    it: { ref: (n) => `Nota ${n}`, back: (n) => `Torna al testo (nota ${n})` },
    en: { ref: (n) => `Note ${n}`, back: (n) => `Back to text (note ${n})` },
    es: { ref: (n) => `Nota ${n}`, back: (n) => `Volver al texto (nota ${n})` },
  };
  const lingua = (env) => testiNote[String((env && env.lang) || "it").slice(0, 2)] || testiNote.it;
  for (const [rule, key] of [["footnote_ref", "ref"], ["footnote_anchor", "back"]]) {
    const base = markdownLibrary.renderer.rules[rule];
    markdownLibrary.renderer.rules[rule] = function (tokens, idx, options, env, slf) {
      const n = tokens[idx].meta.id + 1;
      return base(tokens, idx, options, env, slf).replace("<a ", `<a aria-label="${lingua(env)[key](n)}" `);
    };
  }

  // Lazy-load images embedded in post content — they're below the fold by
  // definition (the hero image is rendered separately, outside markdown),
  // so deferring them cuts initial page weight without affecting LCP.
  const defaultImageRender =
    markdownLibrary.renderer.rules.image ||
    function (tokens, idx, options, env, self) {
      return self.renderToken(tokens, idx, options);
    };
  markdownLibrary.renderer.rules.image = function (tokens, idx, options, env, self) {
    // nel curriculum no: in stampa/PDF le immagini in lazy-load sotto la
    // piega (le certificazioni) rischiano di non essere caricate
    if (!(env && env.layout === "resume")) tokens[idx].attrSet("loading", "lazy");
    tokens[idx].attrSet("decoding", "async");
    return defaultImageRender(tokens, idx, options, env, self);
  };

  eleventyConfig.setLibrary("md", markdownLibrary);

  return {
    passthroughFileCopy: true,
    dir: {
      input: "src",
      output: "public",
    },
  };
};
