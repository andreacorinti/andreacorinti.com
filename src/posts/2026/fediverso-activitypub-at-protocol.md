---
layout: postita
title: "Fediverso, ActivityPub e AT Protocol spiegati in soldoni"
subtitle: "Niente santi, solo servizi"
sommario: "Cos'è il fediverso, cosa sono ActivityPub e l'AT Protocol di Bluesky, chi ci mette i soldi e perché, spiegato senza tecnicismi da uno che li usa tutti e due (e che da Mastodon, alla fine, non se ne va)."
seoDescription: "Fediverso, ActivityPub, Mastodon e AT Protocol di Bluesky spiegati senza tecnicismi: istanze, server, finanziamenti, interessi e differenze, con schemi semplici."
immagine: /img/fediverso-activitypub-at-protocol/mastodon-postino-revoy.jpg
tags: ["internet"]
date: 2026-12-04
lang: it-IT
---

<small>_immagine di copertina: la mascotte di Mastodon in versione postino, disegno di [David Revoy](https://www.davidrevoy.com/), [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:2023-07-26_Mastodon-mascot-as-postman_by-David-Revoy.jpg), via Wikimedia Commons: perché alla fine, che sia un'istanza o un relay, è sempre questione di chi porta la posta_</small>

Nel post su [teal.fm](/posts/da-lastfm-a-tealfm/) avevo promesso che sull'AT Protocol ci sarei tornato con calma in un post a parte, ed eccoci qua...

Solo che, come al solito, mi è scappata la mano: per spiegare l'AT Protocol bisogna spiegare anche cosa _non_ è, e quindi tocca partire dal fediverso, da ActivityPub e da Mastodon, cioè il posto dove sto (più o meno) da quattro anni e passa.

Una premessa: questo post esce solo in italiano, e il motivo è semplice, cioè che in inglese l'ha già scritto meglio di quanto potrei mai fare io Dan Abramov, in un articolo che si chiama [There are no instances in atproto](https://overreacted.io/there-are-no-instances-in-atproto/) (me l'aveva linkato [Ste](https://bsky.app/profile/beiorni.mu.social) su Bluesky proprio quando chiedevo se Eurosky e compagnia fossero tipo le istanze del fediverso).

Se masticate l'inglese e vi piacciono gli schemini andate pure di là, io qui provo a fare la versione per chi di digitale mastica il minimo indispensabile, un po' come avevo fatto col [feed RSS in soldoni](/posts/rss-spiegato/) (e vedrete che non è un caso, perché gli RSS c'entrano parecchio).

## Cos'è il fediverso, in soldoni

Partiamo dalla parola: fediverso viene da "federazione" più "universo", ed è l'insieme di tanti social diversi che però **riescono a parlarsi tra loro**.

Il più famoso è [Mastodon](https://joinmastodon.org/), che somiglia parecchio al vecchio Twitter, ma ci sono anche Pixelfed (tipo Instagram), PeerTube (tipo YouTube), Lemmy (tipo Reddit), Misskey (che è... Misskey, giapponese e un po' matto, ci [sono stato quasi un anno](/posts/misskey/)) e un sacco di altri.

![La mascotte di Mastodon che abbraccia felice la piovra di PeerTube, con un cuoricino accanto](/img/fediverso-activitypub-at-protocol/mastodon-peertube-revoy.jpg)

_Mastodon e PeerTube, due software diversi che si vogliono bene grazie ad ActivityPub, disegno di [David Revoy](https://www.davidrevoy.com/), [CC BY 4.0](https://commons.wikimedia.org/wiki/File:2022-10-30_Mastodon-and-Peertube_by-David-Revoy.jpg), via Wikimedia Commons_

Il trucco è che non esiste un'azienda unica che tiene in piedi tutto: esistono migliaia di **istanze**, cioè server gestiti da qualcuno (un'associazione, un gruppo di amici, un'università, un tizio col pallino dell'informatica nello sgabuzzino) e chi si iscrive "vive" dentro una di queste.

Il paragone che uso sempre è quello dei condomini:

ognuno abita in un palazzo, il palazzo ha il suo amministratore e il suo regolamento, e i palazzi si passano la posta tra loro, quindi io da mastodon.social posso seguire e rispondere a chi sta su mastodon.uno, o pure su misskey.social, senza traslocare.

<figure class="schema-fediverso">
<svg viewBox="0 0 720 420" role="img" aria-labelledby="fedi-title fedi-desc" style="width:100%;height:auto;max-width:720px;color:var(--tdbc-body-text)">
<title id="fedi-title">Il fediverso: tante istanze che si passano i post</title>
<desc id="fedi-desc">Tre riquadri, cioè tre istanze: mastodon.social, misskey.social e mastodon.uno. Dentro ognuna ci sono alcuni pallini, le persone iscritte, che vivono lì. Le tre istanze sono collegate da linee che rappresentano la federazione: i server si scambiano i post tra loro.</desc>
<line x1="130" y1="115" x2="590" y2="115" stroke="var(--tdbc-muted)" stroke-width="2.5" stroke-dasharray="8 6"/>
<line x1="130" y1="115" x2="360" y2="315" stroke="var(--tdbc-muted)" stroke-width="2.5" stroke-dasharray="8 6"/>
<line x1="590" y1="115" x2="360" y2="315" stroke="var(--tdbc-muted)" stroke-width="2.5" stroke-dasharray="8 6"/>
<text x="360" y="100" text-anchor="middle" fill="var(--tdbc-muted)" font-size="17">i server si passano i post</text>
<rect x="30" y="40" width="200" height="150" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="130" y="74" text-anchor="middle" fill="currentColor" font-size="19" font-weight="600">mastodon.social</text>
<circle cx="70" cy="120" r="11" fill="var(--tdbc-english)"/><circle cx="110" cy="120" r="11" fill="var(--tdbc-english)"/><circle cx="150" cy="120" r="11" fill="var(--tdbc-english)"/><circle cx="190" cy="120" r="11" fill="var(--tdbc-english)"/>
<circle cx="70" cy="158" r="11" fill="var(--tdbc-english)"/><circle cx="110" cy="158" r="11" fill="var(--tdbc-english)"/><circle cx="150" cy="158" r="11" fill="var(--tdbc-english)"/>
<rect x="490" y="40" width="200" height="150" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="590" y="74" text-anchor="middle" fill="currentColor" font-size="19" font-weight="600">misskey.social</text>
<circle cx="550" cy="120" r="11" fill="var(--tdbc-english)"/><circle cx="590" cy="120" r="11" fill="var(--tdbc-english)"/><circle cx="630" cy="120" r="11" fill="var(--tdbc-english)"/>
<circle cx="570" cy="158" r="11" fill="var(--tdbc-english)"/>
<rect x="260" y="240" width="200" height="150" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="360" y="274" text-anchor="middle" fill="currentColor" font-size="19" font-weight="600">mastodon.uno</text>
<circle cx="300" cy="320" r="11" fill="var(--tdbc-english)"/><circle cx="340" cy="320" r="11" fill="var(--tdbc-english)"/><circle cx="380" cy="320" r="11" fill="var(--tdbc-english)"/><circle cx="420" cy="320" r="11" fill="var(--tdbc-english)"/>
<circle cx="320" cy="358" r="11" fill="var(--tdbc-english)"/><circle cx="360" cy="358" r="11" fill="var(--tdbc-english)"/>
</svg>
<figcaption><em>ogni pallino è una persona, ogni riquadro un'istanza: tu abiti in un palazzo, e i palazzi si scambiano la posta</em></figcaption>
</figure>

### E ActivityPub cos'è?

È la "lingua comune" che permette a tutti questi palazzi di capirsi, un protocollo (cioè un insieme di regole condivise, un po' come l'email, dove Gmail e Libero si scrivono senza problemi pur essendo aziende diverse) che è diventato uno standard ufficiale del W3C, l'ente che si occupa degli standard del web, nel 2018.

Mastodon parla ActivityPub, Pixelfed parla ActivityPub, Misskey pure, e in teoria si capiscono tutti... in pratica, come raccontavo [tornando su mastodon.social](/posts/di-nuovo-su-mastodon-social/), ognuno ha il suo accento e non sempre è così automatico, ma l'idea è quella.

## Cos'è l'AT Protocol (e Bluesky)

L'AT Protocol (o atproto, per gli amici) è il protocollo su cui gira [Bluesky](https://bsky.app/), e a prima vista uno pensa:

"ok, stessa roba del fediverso con un altro nome".

Ecco... no, ed è proprio questo il punto dell'articolo di Abramov, che già dal titolo ve lo dice chiaro: **nell'AT Protocol le istanze non ci sono.**

Nel fediverso il tuo account, i tuoi post, i tuoi follower e l'app che usi per leggere stanno tutti nello stesso posto, l'istanza appunto, mentre nell'AT Protocol queste cose vengono separate:

- da una parte ci sono **i tuoi dati**, cioè post, like, ascolti musicali e quant'altro, che stanno in una specie di archivio personale (il PDS, se volete la sigla, ma non serve ricordarsela) che puoi tenere da Bluesky, da un altro fornitore come [Eurosky](https://eurosky.tech/) o addirittura a casa tua, e cambiare quando ti pare;
- dall'altra ci sono **le app**, che pescano da tutti questi archivi e ti mostrano quello che ti interessa: Bluesky è una di queste app, [teal.fm](https://teal.fm/) (quella degli ascolti) un'altra, [Leaflet](https://leaflet.pub/) (per i blog) un'altra ancora, e tutte usano lo **stesso account**;
- in mezzo c'è il **relay**, che è un po' il postino della situazione: raccoglie tutto quello che succede negli archivi e lo smista alle app.

<figure class="schema-atproto">
<svg viewBox="0 0 720 530" role="img" aria-labelledby="atp-title atp-desc" style="width:100%;height:auto;max-width:720px;color:var(--tdbc-body-text)">
<title id="atp-title">L'AT Protocol: i tuoi dati da una parte, le app dall'altra</title>
<desc id="atp-desc">In basso tre riquadri dove stanno i dati delle persone: i server di Bluesky, Eurosky e un server a casa propria, ognuno con alcuni pallini. In mezzo un riquadro lungo, il relay, che raccoglie tutto. In alto tre app, Bluesky, teal.fm e Leaflet, che leggono dal relay. Una freccia tratteggiata in basso mostra un pallino che trasloca da Bluesky a Eurosky tenendosi l'account.</desc>
<defs><marker id="atp-freccia" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--tdbc-muted)"/></marker></defs>
<text x="20" y="22" fill="var(--tdbc-muted)" font-size="16">le app (quello che vedi)</text>
<rect x="30" y="35" width="200" height="65" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="130" y="75" text-anchor="middle" fill="currentColor" font-size="20" font-weight="600">Bluesky</text>
<rect x="260" y="35" width="200" height="65" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="360" y="75" text-anchor="middle" fill="currentColor" font-size="20" font-weight="600">teal.fm</text>
<rect x="490" y="35" width="200" height="65" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="590" y="75" text-anchor="middle" fill="currentColor" font-size="20" font-weight="600">Leaflet</text>
<line x1="200" y1="185" x2="130" y2="104" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<line x1="360" y1="185" x2="360" y2="104" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<line x1="520" y1="185" x2="590" y2="104" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<rect x="110" y="185" width="500" height="60" rx="10" fill="var(--tdbc-bg)" stroke="var(--tdbc-muted)" stroke-width="2.5" stroke-dasharray="8 6"/>
<text x="360" y="222" text-anchor="middle" fill="currentColor" font-size="18">relay: il postino che raccoglie e smista</text>
<line x1="130" y1="330" x2="200" y2="249" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<line x1="360" y1="330" x2="360" y2="249" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<line x1="590" y1="330" x2="520" y2="249" stroke="var(--tdbc-muted)" stroke-width="2.5" marker-end="url(#atp-freccia)"/>
<rect x="30" y="330" width="200" height="110" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="130" y="362" text-anchor="middle" fill="currentColor" font-size="18" font-weight="600">server di Bluesky</text>
<circle cx="70" cy="405" r="11" fill="var(--tdbc-english)"/><circle cx="110" cy="405" r="11" fill="var(--tdbc-english)"/><circle cx="150" cy="405" r="11" fill="var(--tdbc-english)"/><circle cx="190" cy="405" r="11" fill="var(--tdbc-english)"/>
<rect x="260" y="330" width="200" height="110" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="360" y="362" text-anchor="middle" fill="currentColor" font-size="18" font-weight="600">Eurosky</text>
<circle cx="320" cy="405" r="11" fill="var(--tdbc-english)"/><circle cx="360" cy="405" r="11" fill="var(--tdbc-english)"/>
<rect x="490" y="330" width="200" height="110" rx="10" fill="var(--tdbc-bg)" stroke="currentColor" stroke-width="2.5"/>
<text x="590" y="362" text-anchor="middle" fill="currentColor" font-size="18" font-weight="600">a casa tua</text>
<circle cx="590" cy="405" r="11" fill="var(--tdbc-english)"/>
<path d="M190 445 Q 255 495 320 445" fill="none" stroke="var(--tdbc-muted)" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#atp-freccia)"/>
<text x="255" y="515" text-anchor="middle" fill="var(--tdbc-muted)" font-size="16">trasloco: l'account (e i post) vengono con te</text>
<text x="20" y="315" fill="var(--tdbc-muted)" font-size="16">i tuoi dati (dove stanno)</text>
</svg>
<figcaption><em>i dati stanno in basso, le app in alto, e in mezzo il postino: cambi app o cambi casa senza perdere niente</em></figcaption>
</figure>

### Tipo gli RSS, insomma!

Ecco, esatto, ed è lo stesso Abramov a dirlo: l'AT Protocol è **"come gli RSS, ma per qualsiasi tipo di roba"**.

Pensateci: un blog sta dove vuole lui (su WordPress, su un server suo, ovunque), e poi c'è un lettore RSS che va a raccogliere gli articoli da tutti i blog che vi interessano, e se il lettore chiude o non vi piace più ne prendete un altro, ma i blog restano dove sono.

Nell'AT Protocol è uguale, solo che al posto degli articoli ci sono post, ascolti, recensioni, qualsiasi cosa, e al posto del lettore RSS ci sono le app, e infatti se ci fate caso è proprio quello che è successo a me con teal.fm: **non mi sono iscritto a niente**, ho usato lo stesso account di Bluesky e i miei ascolti sono finiti nel mio archivio, che poi teal.fm e Rocksky leggono.

Nel fediverso questa cosa non si può fare, o meglio: se voglio usare Pixelfed mi faccio un altro account su un'istanza Pixelfed, e se voglio usare PeerTube un altro ancora, e poi li "collego" seguendoli a vicenda (sì, l'ho fatto, e sì, è scomodo).

### E il trasloco?

Altra differenza grossa: su Mastodon il nome dell'istanza fa parte del tuo nome (io sono `@Xabacadabra@mastodon.social`), e se cambi palazzo puoi portarti dietro i follower, ma **i tuoi vecchi post restano lì** (o spariscono, se l'istanza chiude, ed è successo più di una volta), mentre nell'AT Protocol il tuo nome può essere un dominio tuo (il mio è `@andreacorinti.com`, come il blog) e cambiando fornitore ti porti dietro tutto, post compresi.

Abramov dice che legare il posto dove stanno i dati all'app che li mostra è stato **"il peccato originale"**, e su questo, con tutto l'affetto che ho per il fediverso, faccio fatica a dargli torto.

## Istanze: pro e contro

Detto questo, non vorrei passare per quello che ha visto la luce sulla via di Damasco (anzi, di Palo Alto): le istanze hanno i loro vantaggi, eh!

![La mascotte di Mastodon con una scopa e un secchio in testa, accanto alla volpina di Pleroma con lo spazzolone, tutte e due soddisfatte dopo le pulizie](/img/fediverso-activitypub-at-protocol/mastodon-pleroma-spam-revoy.jpg)

_Mastodon e Pleroma che fanno pulizia dello spam, cioè il lavoro (spesso gratuito) di chi modera le istanze, disegno di [David Revoy](https://www.davidrevoy.com/), [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:2024-02-20_Masto-and-Pleroma-cleaning-spams_by-David-Revoy.jpg), via Wikimedia Commons_

<aside class="post-aside" aria-labelledby="istanze-pro-contro">
<h2 id="istanze-pro-contro">Le istanze, in breve</h2>

**Cosa funziona:**

- comunità piccole con regole proprie, e [istanze tematiche](/posts/istanze-tematiche/) dove trovi subito gente col tuo stesso pallino;
- moderatori in carne e ossa, spesso vicini alla comunità (e lo spam, rispetto a Bluesky, è quasi un miraggio...almeno, se non siete su mastodon.social o un'altra istanza gargantuesca);
- se un'istanza diventa tossica le altre possono "staccarla", e nessuno può comprarsi tutto il fediverso in un colpo.

**Cosa non funziona:**

- devi scegliere un'istanza prima ancora di capire cosa sia, ed è il primo motivo per cui la gente scappa;
- vedi solo quello che la tua istanza conosce, quindi thread a metà e ricerche diverse a seconda di dove stai;
- tutto dipende da amministratori spesso volontari, che possono stancarsi, finire i soldi o litigare con l'istanza accanto, e a quel punto ci vai di mezzo tu.

</aside>

Io stesso negli anni ho fatto il moderatore, sono stato su un'istanza piccola, su una [monoistanzina](/posts/scadenza-fediverso/) tutta mia, su Misskey e ora di nuovo su mastodon.social, e la sensazione è sempre la stessa:

il concetto di istanza **si porta dietro più problemi che vantaggi**, perché i vantaggi ci sono ma li sente soprattutto chi le gestisce, mentre i problemi arrivano dritti a chi le usa, che nella maggior parte dei casi vorrebbe solo leggere e chiacchierare senza un corso accelerato su server e federazioni.

## Chi c'è dietro: soldi e interessi

E qui arriviamo alla parte che m'interessa di più, perché in queste discussioni si finisce sempre a fare il tifo come allo stadio, mentre a me pare che **non ci siano santi**, ma servizi, che possono essere più o meno virtuosi e più o meno utili a chi li usa davvero.

### Bluesky

Bluesky nasce nel 2019 come progetto interno di Twitter, voluto da Jack Dorsey, poi nel 2021 diventa una società indipendente (una _public benefit corporation_ americana, cioè un'azienda che oltre ai profitti dovrebbe perseguire anche uno scopo di utilità pubblica) con 13 milioni di dollari arrivati da Twitter stesso, e da lì è tutto un susseguirsi di investitori:

- 8 milioni di dollari nel 2023, il primo giro "seed";
- 15 milioni nel 2024, con a capo [Blockchain Capital](https://techcrunch.com/2024/10/24/bluesky-raises-15m-series-a-plans-to-launch-subscriptions/), un fondo che investe in cripto (e l'utenza, comprensibilmente, non l'aveva presa benissimo, tant'è che Bluesky aveva messo subito le mani avanti promettendo niente token, niente NFT e compagnia bella);
- 100 milioni nell'aprile 2025, guidati da Bain Capital Crypto, con dentro anche True Ventures, Bloomberg Beta e la Knight Foundation, round che però è stato reso pubblico [solo a marzo 2026](https://www.geekwire.com/2026/bluesky-discloses-100m-series-b-round-raised-last-year/).

Sempre a marzo 2026 la CEO Jay Graber ha lasciato il timone (resta in azienda, come responsabile dell'innovazione) e al suo posto, per ora ad interim, c'è [Toni Schneider](https://techcrunch.com/2026/03/09/bluesky-ceo-jay-graber-steps-down/), ex CEO di Automattic (quelli di WordPress.com) e socio proprio di True Ventures, uno degli investitori.

![Jay Graber, sorridente, seduta su un divano davanti allo schermo verde del Knight Media Forum 2025](/img/fediverso-activitypub-at-protocol/jay-graber-knight-2025.jpg)

_Jay Graber al Knight Media Forum di Miami nel febbraio 2025, quando era ancora CEO di Bluesky (e la Knight Foundation, guarda caso, è tra gli investitori del round da 100 milioni), foto di Jennifer 8. Lee, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jay_Graber_at_the_2025_Knight_Media_Forum_4_(cropped).jpg), via Wikimedia Commons_

Tradotto: chi mette 100 milioni prima o poi vorrà indietro qualcosa, e il fatto che l'AT Protocol permetta di andarsene portandosi dietro i dati è, in un certo senso, **la garanzia** che ci danno per farci fidare... ma intanto la stragrande maggioranza degli account, il relay principale e l'app più usata stanno tutti sui server di Bluesky, quindi la porta d'uscita c'è, ma per ora la usano in pochi (Abramov, per dire, il trasloco su Eurosky l'ha fatto).

### Mastodon

Mastodon nasce nel 2016 da Eugen Rochko, sviluppatore tedesco, ed è un software libero gestito da un'organizzazione senza scopo di lucro, che negli ultimi anni si è riorganizzata (Rochko ha lasciato il ruolo di guida a fine 2025, e l'idea è spostare tutto in [un'associazione con sede in Belgio](https://blog.joinmastodon.org/2025/11/the-future-is-ours-to-build-together/)).

I soldi arrivano soprattutto da donazioni, circa 337mila euro in un anno tra settembre 2024 e settembre 2025, più qualche entrata come l'hosting dell'istanza della Commissione Europea, e nel 2026 da [614mila euro del Sovereign Tech Fund](https://blog.joinmastodon.org/2026/04/sovereign-tech-agency-funding/), il fondo pubblico tedesco per il software libero, che serviranno tra le altre cose ai messaggi privati cifrati.

Niente investitori da ripagare, quindi, ma anche un bilancio da piccola associazione per un software che fa girare migliaia di server, e le singole istanze (questo è importante!) si pagano a parte, con le donazioni di chi le usa o di tasca degli amministratori.

<figure class="soldi-social">
<svg viewBox="0 0 720 330" role="img" aria-labelledby="soldi-title soldi-desc" style="width:100%;height:auto;max-width:720px;color:var(--tdbc-body-text)">
<title id="soldi-title">I soldi di Bluesky e di Mastodon, in scala</title>
<desc id="soldi-desc">Barre orizzontali in scala. Bluesky ha raccolto circa 136 milioni di dollari tra il 2021 e il 2025: 13 da Twitter, 8 nel seed del 2023, 15 nella serie A del 2024 e 100 nella serie B del 2025, e la sua barra occupa quasi tutta la larghezza. Il finanziamento del Sovereign Tech Fund a Mastodon, 614mila euro, e le donazioni a Mastodon in un anno, 337mila euro, sono barre quasi invisibili, larghe un paio di pixel.</desc>
<text x="245" y="62" text-anchor="end" fill="currentColor" font-size="18" font-weight="600">Bluesky</text>
<text x="245" y="84" text-anchor="end" fill="var(--tdbc-muted)" font-size="15">investitori, 2021-2025</text>
<rect x="260" y="45" width="40" height="40" fill="var(--tdbc-english)" opacity="0.55"/>
<rect x="300" y="45" width="25" height="40" fill="var(--tdbc-english)" opacity="0.75"/>
<rect x="325" y="45" width="46" height="40" fill="var(--tdbc-english)" opacity="0.55"/>
<rect x="371" y="45" width="309" height="40" fill="var(--tdbc-english)"/>
<text x="260" y="112" fill="currentColor" font-size="16">≈ 136 milioni di $ (13 + 8 + 15 + 100)</text>
<text x="245" y="172" text-anchor="end" fill="currentColor" font-size="18" font-weight="600">Mastodon</text>
<text x="245" y="194" text-anchor="end" fill="var(--tdbc-muted)" font-size="15">Sovereign Tech Fund, 2026</text>
<rect x="260" y="155" width="2" height="40" fill="var(--tdbc-english)"/>
<text x="274" y="181" fill="currentColor" font-size="16">614mila € (sì, è quella lineetta)</text>
<text x="245" y="262" text-anchor="end" fill="currentColor" font-size="18" font-weight="600">Mastodon</text>
<text x="245" y="284" text-anchor="end" fill="var(--tdbc-muted)" font-size="15">donazioni, un anno</text>
<rect x="260" y="245" width="1.5" height="40" fill="var(--tdbc-english)"/>
<text x="274" y="271" fill="currentColor" font-size="16">337mila €</text>
<line x1="258" y1="30" x2="258" y2="300" stroke="var(--tdbc-border-subtle)" stroke-width="1"/>
</svg>
<figcaption><em>in scala, più o meno (dollari da una parte, euro dall'altra): non è un confronto alla pari, perché un investimento non è una donazione, ma rende l'idea delle forze in campo</em></figcaption>
</figure>

### Quindi chi sono i buoni?

Nessuno, o tutti e due, a seconda di come la guardate:

Bluesky ha i soldi, una squadra che sforna funzioni a ritmo serrato e un protocollo che secondo me **sulla carta** risolve meglio il problema di fondo, ma ha anche investitori che vorranno un ritorno e un ecosistema che, per ora, è decentralizzato più nelle intenzioni che nei fatti;

Mastodon e il fediverso hanno dalla loro l'assenza di padroni, standard aperti e una cultura (testi alternativi, moderazione umana, niente pubblicità) che è stata copiata pure da Bluesky, ma vivono di buona volontà, crescono piano e scaricano sulle spalle dell'utente scelte tecniche che l'utente non dovrebbe nemmeno vedere.

E sì, lo so che detta così sembra il classico "la verità sta nel mezzo", ma non è quello che intendo: intendo che **non dobbiamo affezionarci ai loghi**, ma guardare cosa ci danno e cosa ci chiedono in cambio, oggi, e tenerci sempre una porta aperta per andarcene domani.

## Mastodon 5.0: un passo verso l'altra sponda?

Il tempismo poi è curioso, perché in questi giorni la [versione 5.0 di Mastodon](https://coywolf.com/news/fediverse/mastodon-50-is-here-with-a-redesigned-web-interface-and-custom-feeds/) sta arrivando su un sacco di istanze, mentre su mastodon.social ce l'abbiamo già da parecchio (io ci ero [tornato a fine ottobre](/posts/di-nuovo-su-mastodon-social/) proprio per curiosità verso la 5).

Ed è una versione che, a guardarla bene, strizza parecchio l'occhio a Bluesky:

- le vecchie liste diventano **feed personalizzati** e finiscono in bella vista nella barra laterale;
- "Di tendenza" diventa "Esplora", i "preferiti" diventano "mi piace", i "segnalibri" diventano "post salvati";
- puoi seguire o silenziare un hashtag direttamente dal post, e nascondere i conteggi di like e condivisioni;
- e poi una nuova finestra per scrivere, un'interfaccia rifatta e il blocco predefinito dei principali crawler delle intelligenze artificiali (e questo è un gran bel punto a favore, eh).

Tutto bello, ma c'è un dettaglio che riassume benissimo il discorso di prima:

**se e quando vedi queste novità dipende da dove abiti**, perché ogni istanza aggiorna quando il suo amministratore ha tempo e voglia, e infatti c'è chi la 5 ce l'ha da mesi, chi da qualche giorno e chi la vedrà chissà quando.

E pure i feed personalizzati, che su Bluesky chiunque può creare e condividere con tutti, su Mastodon restano roba tua e della tua istanza, perché il palazzo è sempre quello.

## Quindi, me ne vado dal fediverso?

No!

Lo so, ad agosto dell'anno scorso avevo fissato pure una [data di scadenza](/posts/scadenza-fediverso/), poi è arrivato dicembre e invece di cancellare tutto ho cambiato istanza (due volte, nel giro di un anno) e ho iniziato a usare Bluesky sul serio (ne ho scritto [in inglese](/posts/bluesky-first-week-fediverse/), che lì è la lingua che uso)...

Ma il fediverso mi piace, nonostante tutto: in questi anni ci ho conosciuto un sacco di persone interessanti, alcune delle quali oramai sento anche fuori, e credo abbia potenzialità enormi, soprattutto adesso che pure in Europa si comincia a parlare seriamente di sovranità digitale.

Quello che cambierà è **come** lo uso:

Mastodon diventa il mio angolo italiano, quello dove scrivo in italiano, condivido i post del blog e raccolgo i commenti che vedete qui sotto, e dove ritrovo le persone che conosco da anni, senza più aspettarmi che sia il posto dove scoprire gente nuova o seguire le discussioni del mondo, cosa che per me oggi funziona meglio altrove;

e il blog resta nel mezzo, come sempre, a fare da casa base per tutto il resto (che poi, a pensarci, è proprio l'idea dell'AT Protocol, ma fatta a mano e con lo scotch).

Più che "Mastodon sì o no", insomma, credo che al fediverso servano ragionamenti più grandi, e un **equilibrio** tra Mastodon e le altre piattaforme, ActivityPub compreso: ponti come [Bridgy Fed](https://fed.brid.gy/), che già oggi permette a chi sta su Mastodon di seguire e rispondere a chi sta su Bluesky (e viceversa) senza farsi un altro account, meno attaccamento ai propri palazzi e un po' meno paura di guardare cosa fanno di buono gli altri.

Perché alla fine, a me di stare su un protocollo piuttosto che su un altro frega relativamente:

m'interessa poter parlare con le persone, ritrovare quello che ho scritto anche tra dieci anni, e non dover chiedere il permesso a nessuno per farlo.

## L'unica sovranità digitale vera

In tutto questo papocchio, in ogni caso, una cosa è sicura:

**avere un proprio sito, un blog, un dominio** (o comunque lo vogliate chiamare) è l'unica vera garanzia di "sovranità" digitale che il web ci offre, perché i social vanno e vengono, le istanze chiudono, gli investitori cambiano idea, ma un indirizzo che è vostro resta vostro, e da lì potete agganciarvi a Mastodon, a Bluesky o a quello che verrà dopo (non a caso il mio nome su Bluesky è proprio il dominio di questo blog, e i commenti di tutti e due finiscono qui sotto).

E fa specie, davvero, che non se ne rendano conto non solo tante persone e tanti content creator, che magari hanno costruito anni di lavoro su una piattaforma che domani può cambiare le regole o sparire, ma anche vere e proprie aziende, che di fatto hanno delegato tutta la loro presenza in rete a un social network e non sembrano volerci fare i conti...

fino al giorno in cui l'algoritmo cambia umore, o la pagina viene sospesa per sbaglio, e a quel punto tocca ricominciare da zero.

_Il seguito, con soldi e bilanci: [Chi c'è dietro Eurosky e Mastodon](/posts/chi-ce-dietro-eurosky-mastodon/)_

<mastodon-comments host="mastodon.social" user="Xabacadabra" tootId="117728015746363143"></mastodon-comments>
