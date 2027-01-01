---
layout: postita
title: "Da Last.fm a teal.fm (più o meno)"
subtitle: "sedici anni di ascolti in trasloco sull'AT Protocol"
sommario: "Scrobblo su Last.fm da sedici anni, circa 140.000 ascolti: ora li porto anche su teal.fm, lo scrobbler dell'AT Protocol, tra Malachite, Web Scrobbler e Rocksky. Com'è andata."
immagine: /img/da-lastfm-a-tealfm/his-masters-voice.jpg
tags: ["musica", "internet"]
date: 2026-12-03
lang: it-IT
translation: /posts/from-lastfm-to-tealfm/
---

_(L'immagine è [His Master's Voice](https://commons.wikimedia.org/wiki/File:His_Master%27s_Voice.jpg) di Francis Barraud, 1898, pubblico dominio: Nipper, il primo ascoltatore della storia a farsi notare)_

Se ultimamente ho cominciato a sperimentare parecchio con l'AT Protocol, galeotto è stato il solito [Zel](https://bsky.app/profile/matteozel.bsky.social) e il suo entusiasmo contagioso per tutto quello che ci sta nascendo sopra: applicativi che vanno ben oltre il mero "clone di Twitter" (il suo blog, per dire, sta su [Leaflet](https://zel.leaflet.pub/), che gira proprio lì) e che stavolta mi hanno portato dritto nel caro vecchio territorio musicale.

Perché sì, scrobblo su [Last.fm](https://www.last.fm/) da sedici anni (sì, sedici, mi sento vecchio a scriverlo): circa 140.000 ascolti, cioè più o meno tutta la musica che ho sentito da allora, Disco del Mese compresi.

Qualche giorno fa su Bluesky ho chiesto come funzionano Eurosky e Mu dentro l'AT Protocol, e se in pratica sono tipo le istanze del Fediverso... mi hanno risposto in due: [Ste](https://bsky.app/profile/beiorni.mu.social) con [un articolo di Dan Abramov](https://overreacted.io/there-are-no-instances-in-atproto/) che spiega proprio questo, ed Ewan Croft consigliandomi [teal.fm](https://teal.fm/). E vabbè, potevo non provarlo?

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:pftjufgriyqcvqys2av3q3o6/app.bsky.feed.post/3n3pb4udl6c2n" data-bluesky-cid="bafyreicx7mhwehsgvvnex7zwl7eu2t6os75u5a4fzl3erpfcb3ts3i6kxm"><p lang="en">How do Eurosky and Mu work within the AT Protocol? 

Are they similar to Fediverse instances, with separate communities and servers, or is the architecture different?

Not planning to migrate, just curious about how the ecosystem is evolving (Also, Mu makes me think of One Piece 🐒)</p>&mdash; <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6?ref_src=embed">Xab (@andreacorinti.com)</a> <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6/post/3n3pb4udl6c2n?ref_src=embed">2026-12-02T17:14:13.542Z</a></blockquote>

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:ofrbh253gwicbkc5nktqepol/app.bsky.feed.post/3n3pjp67n3222" data-bluesky-cid="bafyreigznymn7rnpj6cyyacgd7ty4pv5ljoeu4dipudv3j4cg6xrgxkpay"><p lang="en">by the way I recommend @teal.fm if you want to move away from Last.fm

teal.fm/start</p>&mdash; <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol?ref_src=embed">ewan (@ewancroft.uk)</a> <a href="https://bsky.app/profile/did:plc:ofrbh253gwicbkc5nktqepol/post/3n3pjp67n3222?ref_src=embed">2026-12-02T19:47:37.808Z</a></blockquote>
<script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>

<aside class="post-aside" aria-labelledby="atproto-activitypub">
<h2 id="atproto-activitypub">AT Protocol e ActivityPub, in due parole</h2>

- **Fediverso (ActivityPub)**: Mastodon e compagnia. Ti iscrivi a un'istanza e il tuo account vive lì dentro, poi le istanze si scambiano i post tra loro.
- **AT Protocol (Bluesky)**: le istanze non ci sono. I tuoi dati stanno in un archivio personale, che puoi tenere da un fornitore o in casa (e cambiare quando ti pare), e le app leggono da lì, un po' come i lettori RSS leggevano i blog.

Bluesky è una di queste app, teal.fm un'altra: **stesso account, dati che restano tuoi**.

Il discorso è parecchio più lungo di così e ci tornerò sopra in un post a parte, promesso!

</aside>

## Cos'è teal.fm

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/teal-profilo.png" alt="Il mio profilo su teal.fm con 10.324 ascolti totali: artisti, brani e album più ascoltati del mese, con gli Opeth in testa"><figcaption>Il mio profilo su <a href="https://teal.fm/profile/andreacorinti.com">teal.fm</a>, a importazione ancora in corso</figcaption></figure>

teal.fm è uno scrobbler per l'_Atmosphere_ (così chiamano l'insieme delle app costruite sull'AT Protocol), ma attenzione: non è lui ad ascoltare la musica al posto tuo.

Serve un programmino che registra cosa suoni e salva ogni ascolto nel tuo account, lo stesso di Bluesky, da cui poi teal.fm lo legge (e gli ascolti sono pubblici, come su Last.fm). Nella [pagina per iniziare](https://teal.fm/start) ne consigliano due, [multi-scrobbler](https://github.com/FoxxMD/multi-scrobbler) e [piper](https://github.com/teal-fm/piper), tutti e due da far girare su un computer o un server tuo... e qui casca un po' l'asino, ma ci arriviamo.

## Portarsi dietro sedici anni di ascolti

Prima di tutto lo storico: per importare la cronologia da Last.fm c'è [Malachite](https://malachite.croft.click/), sempre di Ewan Croft. Ho provato col CSV esportato da Last.fm e il responso è stato 138.979 ascolti, tempo stimato quasi diciotto ore (!) perché il collo di bottiglia sono i limiti di richieste, tant'è che per cronologie così lunghe lo stesso Malachite consiglia la versione da riga di comando.

Alla fine ho ceduto e ho fatto [Last.fm Pro](https://www.last.fm/pro) per passare dall'API invece che dal CSV, ma la vera svolta è stata seguire il consiglio e passare alla versione da riga di comando... che però non è stata proprio una passeggiata, ecco.

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:pftjufgriyqcvqys2av3q3o6/app.bsky.feed.post/3n3pjxhabwk2k" data-bluesky-cid="bafyreibpov23mjv6qktec7ogfdrp667airh4r2qtdm3h3cg4igfdmwspx4"><p lang="en">Quick experiment with malachite by @ewancroft.uk  to bring my lastfm scrobbles to @teal.fm buuuutm as the warning rightly says, the csv takes forever (140k scrobbles and 16 years definitely count as a large import I guess 🫠)

Guess I&#39;ll have to get lastfm pro for the api, uff 👺</p>&mdash; <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6?ref_src=embed">Xab (@andreacorinti.com)</a> <a href="https://bsky.app/profile/did:plc:pftjufgriyqcvqys2av3q3o6/post/3n3pjxhabwk2k?ref_src=embed">2026-12-02T19:52:15.703Z</a></blockquote>

### Malachite da riga di comando

Il CLI di Malachite sta dentro un monorepo, [ewanc26/pkgs](https://github.com/ewanc26/pkgs), quindi niente installazione al volo: ho scaricato il repository, attivato pnpm (che serve a gestire i vari sottopacchetti del progetto) e compilato tutto con `pnpm install` e `pnpm run build`. Per non installare il comando a livello di sistema sono entrato direttamente nella cartella del pacchetto (`packages/malachite`) e da lì ho fatto il login col mio account Bluesky / Atmosphere con `pnpm start --oauth-login`, che si salva la sessione in locale.

Fin qui tutto liscio... poi l'importazione dei 134.400 ascolti che mancavano all'appello è esplosa con un bel `Maximum call stack size exceeded`: troppa roba per lo stack di JavaScript con le impostazioni di default! La soluzione è stata lanciare direttamente l'eseguibile compilato, dandogli uno stack più grande:

```bash
node --stack-size=65536 dist/index.js -i ~/Scaricati/lastfmstats-XabaCadabra.csv -m sync
```

E poi c'è il collo di bottiglia vero, cioè i limiti di scrittura dei server di Bluesky: 5.000 punti l'ora ma soprattutto 35.000 al giorno, e visto che ogni ascolto ne costa 3 fanno circa 11.600 scrobble al giorno, per cui l'importazione completa ci mette una dozzina di giorni abbondante: per fortuna si può interrompere quando si vuole con un Ctrl+C e riprendere i giorni dopo rilanciando lo stesso comando, che con `-m sync` salta da solo gli ascolti già caricati. Insomma, una maratona a tappe, ma almeno ogni tanto il PC lo posso spegnere 😄

Con tutti questi scrobble, quindi, l'importazione andrà avanti per diversi giorni: mentre scrivo siamo al 7% (sì, avete letto bene). Quando avrò finito, eventualmente, aggiornerò qui il post per dirvi quanto tempo ci ho messo davvero.

### Aggiornamento: finito!

31 dicembre 2026, giusto in tempo per chiudere l'anno: l'importazione è finita! Altro che dozzina di giorni, tra una tappa e l'altra c'è voluto quasi un mese, ma adesso su teal.fm c'è tutto, dal primo scrobble del 4 marzo 2010 (_The Curse of Fëanor_ dei Blind Guardian, e direi che poteva andarmi molto peggio!) fino a quelli di oggi: **141.721 ascolti**, compresi quelli nuovi che nel frattempo ha continuato a copiare Rocksky.

Alla fine, tra l'altro, non ho usato solo la riga di comando: ho fatto un mix tra il Malachite in locale e [quello web](https://malachite.croft.click/), a seconda del momento.

## Scrobble in mirror (ovvero: Last.fm più teal.fm)

L'idea era semplice: continuare a mandare gli ascolti a Last.fm e, in contemporanea, pure a teal.fm. Nella pratica è stato un piccolo giro dell'oca.

Sul telefono Android uso [Pano Scrobbler](https://github.com/kawaiiDango/pano-scrobbler), mentre da PC scrobblo da anni con [Web Scrobbler](https://addons.mozilla.org/firefox/addon/web-scrobbler/), l'estensione per Firefox che mi tiene compagnia tra Bandcamp e YouTube Music e ti fa scegliere esattamente da quali siti scrobblare. Per fare qualche prova ho installato Pano Scrobbler pure su Linux, ma lì vede Firefox come un'unica app e non distingue i siti (o scrobbli tutto quello che passa dal browser, o niente), quindi sono tornato di corsa al buon vecchio Web Scrobbler.

Poi teal.fm: ho valutato multi-scrobbler, che su Linux Mint gira anche con Node.js senza bisogno di Docker, ma va tenuto sempre acceso sul PC per sincronizzare gli ascolti... e no grazie, il mio portatile non è un server (né voglio che lo diventi).

Alla fine ho risolto con [Rocksky](https://rocksky.app/), un servizio online sull'AT Protocol che legge in automatico i miei ascolti da Last.fm (serve una chiave API di Last.fm, che una volta era gratis e ora richiede il piano Pro... tanto ormai l'avevo fatto per Malachite) e li copia in mirror su teal.fm, senza server né app da tenere aperte: io scrobblo su Last.fm come sempre e il resto va da solo.

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/scrobble-mirror.svg" alt="Schema: Firefox con Web Scrobbler e Android con Pano Scrobbler mandano gli ascolti a Last.fm; Rocksky li legge da Last.fm e li copia nel mio account AT Protocol, dove li legge teal.fm"><figcaption>Il giro completo: io scrobblo solo su Last.fm, al resto pensa Rocksky</figcaption></figure>

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/rocksky-profilo.png" alt="Il mio profilo su Rocksky, iscritto dal 2 dicembre 2026: i primi 8 scrobble in mirror, con Harvest degli Opeth come brano più ascoltato"><figcaption>I primi scrobble in mirror sul mio profilo <a href="https://rocksky.app/profile/andreacorinti.com">Rocksky</a></figcaption></figure>

Tutto perfetto? Mica tanto: già stamattina ho trovato il primo intoppo, perché Rocksky non sta copiando gli ultimissimi ascolti (il nuovo disco dei Týr, per la cronaca), nonostante su Last.fm compaiano regolarmente...

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/lastfm-ascolti-recenti.png" alt="Gli ascolti recenti sul mio profilo Last.fm: quattro brani del nuovo disco dei Týr negli ultimi venti minuti, prima ancora Opeth, Ihsahn e Vulkan di sette ore prima"><figcaption>Su Last.fm i Týr ci sono eccome...</figcaption></figure>

E Rocksky stesso mi dice di aver fatto il controllo pochi minuti fa, con un "watermark" (cioè, se ho capito bene, il punto fino a cui ha già letto gli ascolti) che sta già oltre i brani dei Týr: quindi li ha visti, ma nel mio profilo l'ultimo ascolto resta quello degli Opeth di qualche ora prima... boh!

<figure class="post-figure"><img src="/img/da-lastfm-a-tealfm/rocksky-mirror.png" alt="Impostazioni di Rocksky: mirror attivo, ultimo controllo il 3 dicembre 2026 alle 08:44:01, watermark alle 08:42:30"><figcaption>...e il mirror di Rocksky dice di essere attivo e aggiornato</figcaption></figure>

Un'ipotesi però ce l'avevo (e il sospettato numero uno era sempre lui, Malachite): per scrivere gli ascolti nel mio account Rocksky deve passare dagli stessi limiti di scrittura di Bluesky che l'importazione si stava divorando, quindi magari gli ascolti nuovi li legge, ma quando prova a salvarli trova la porta chiusa...

E infatti: ho fermato l'importazione e sono andato a chiedere direttamente al mio server (il PDS, cioè dove sta il mio account) quanti punti di scrittura mi restavano.

Per non usare la password vera ho creato una password per le app apposta (su Bluesky: Impostazioni → Privacy e sicurezza → Password delle app), da cancellare subito dopo, poi da terminale ho fatto il login con quella, mi sono preso il token e l'indirizzo del mio PDS e ho provato una scrittura finta, cioè un post vuoto che non passerebbe comunque, giusto per leggere gli header della risposta:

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

Attenzione che il login (`createSession`) ha un limite tutto suo, 10 accessi al giorno, quindi se vi rispondono gli header di quello non è il dato giusto: quello che conta è la risposta di `createRecord`, che nel mio caso era questa:

```text
ratelimit-limit: 35000
ratelimit-remaining: 0
ratelimit-reset: 1796290882
ratelimit-policy: 35000;w=86400
{"error":"RateLimitExceeded","message":"Rate Limit Exceeded"}
```

Tradotto: tetto di 35.000 punti nelle 24 ore (`w=86400`, in secondi), punti rimasti zero, e `ratelimit-reset` dice quando si sblocca (si converte in data e ora con `date -d @1796290882`). Malachite si era mangiato tutto il budget giornaliero, e a Rocksky non restavano nemmeno le briciole!

Se invece volete solo vedere quanti ascolti sono già finiti nel vostro account, senza password né terminale, basta un explorer pubblico dell'AT Protocol come [pdsls.dev](https://pdsls.dev/): si cerca il proprio handle e si apre la collezione `fm.teal.feed.play` (quando ho scritto il post si chiamava ancora `fm.teal.alpha.feed.play`), dove Malachite e Rocksky salvano gli scrobble.

Morale: d'ora in poi l'importazione la fermo un po' prima, verso i 10.000 ascolti al giorno, così resta qualche migliaio di punti libero per Rocksky e per i miei post (che è più lenta, ma vabbè).

## E Last.fm?

Last.fm resta, e per forza di cose: è la fonte di tutto il giro, quindi da lì non me ne vado.

Quello che devo ancora decidere è se valga ancora la pena linkarlo qui sul blog, mentre su Bluesky appena sistemo tutto metto il link a teal.fm.

Intanto, se volete curiosare, i miei ascolti li trovate sia sul [profilo teal.fm](https://teal.fm/profile/andreacorinti.com) che su quello [Rocksky](https://rocksky.app/profile/andreacorinti.com).

Grazie a Zel per avermi trascinato nell'Atmosphere, a Ste per la risposta e il link, a Dan Abramov per l'articolo e a Ewan per Malachite e per il consiglio!

_PS: questo post l'avrei voluto condividere subito anche su Bluesky, ma mi ha risposto con un bel "Rate Limit Exceeded", per lo stesso motivo di Rocksky: niente punti, niente post (e la cosa fa anche un po' ridere, ecco). Ho dovuto aspettare che il contatore si azzerasse, ma alla fine [eccolo qui](https://bsky.app/profile/andreacorinti.com/post/3n3r4bxf7g22g), nella versione in inglese!_

<mastodon-comments host="mastodon.social" user="Xabacadabra" tootId="117721326709829300"></mastodon-comments>
