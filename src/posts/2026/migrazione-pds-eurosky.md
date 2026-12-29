---
layout: postita
title: "Ho spostato il mio PDS su Eurosky (e per un attimo ho perso tutte le immagini)"
subtitle: "Stesso handle, stessi follower, dati in Germania"
sommario: "Ho spostato il mio account atproto dal server di Bluesky a Eurosky: mezz'ora di migrazione, nessuno se n'è accorto, ma le immagini erano rimaste indietro e le vedevo solo grazie alla cache."
seoDescription: "Come ho migrato il mio PDS atproto da Bluesky a Eurosky con EU-HAUL, perché le immagini non erano arrivate e come le ho recuperate con PDS MOOver."
immagine: /img/migrazione-pds-eurosky/pdsmoover-missing-blobs.png
tags: ["internet"]
date: 2026-12-29
lang: it-IT
translation: /posts/moving-pds-eurosky/
---

Lo dico subito, così ci togliamo il pensiero: del GDPR mi importa il giusto, e sulla protezione dei dati in Europa secondo me siamo pure parecchio indietro... e no, non ho niente contro gli Stati Uniti, anzi, anche se l'attuale amministrazione ce la sta mettendo tutta per farmi cambiare idea 🙂

Diciamo che è stata più una curiosità europea: con atproto il PDS, cioè il server dove stanno i tuoi dati, dovrebbe essere davvero tuo e spostabile quando ti pare, e volevo vedere se è vero o se è una di quelle cose che suonano bene solo sulla carta. E [Eurosky](https://eurosky.tech/) (server in Germania, gestito da una fondazione olandese senza scopo di lucro) mi sembrava il posto giusto per provarci.

### Prima di partire: il controllo

Siccome sul mio account non scrive solo Bluesky ma anche un po' di roba mia (il [plugin che pubblica i post inglesi del blog su standard.site](/posts/standard-site-eleventy/), Sky Solitaire e Sky Tiers, [i miei esperimenti atproto](/projects/esperimenti-atproto/)), prima di migrare ho fatto controllare tutto il codice a Claude Code, perché cercavo una cosa sola: indirizzi del server scritti a mano, che dopo la migrazione avrebbero rotto tutto senza manco dirmelo.

Risultato? Niente!

Il plugin e le app trovano il server partendo dal DID, cioè dall'identità dell'account, quindi seguono l'account ovunque vada, e l'unica cosa da rifare dopo era una nuova password per app per il blog e il login sulle due app (morale per chi sviluppa su atproto: **non scrivete mai `bsky.social` a mano**, che poi tocca a voi).

### La migrazione

Eurosky ha uno strumento apposta, [EU-HAUL](https://move.eurosky.tech/): accedi, scegli il server, confermi via email, e via. L'handle `andreacorinti.com` è rimasto lo stesso perché è sul mio dominio, e in circa mezz'ora era tutto fatto: identità, post, follow e tutti i record delle altre app (teal.fm, BookHive, Rocksky, atmochi e i miei giochini), con chi mi segue che non si è accorto di niente.

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/eurosky-migrazione-stato.png" alt="Pagina «Stato della migrazione» di Eurosky: stato «Download dei tuoi dati» allo 0%, da @andreacorinti.com su bankera.us-west.host.bsky.network ad @andreacorinti.com su eurosky.social, «Scaricati: 0 / 602 blob». Il token della migrazione è sfocato"><figcaption>EU-HAUL al lavoro: guardate bene quel «0 / 602 blob», che poi ci torniamo...</figcaption></figure>

### L'intoppo

_Però._

Apro atmochi e il mio pet, Moguri, non c'è più: «Could not find blob».

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/atmochi-blob-mancante.png" alt="atmochi con lo sfondo vuoto al posto del pet e il messaggio «Could not find blob» seguito dal codice dell'immagine, sotto un pulsante «Reload»"><figcaption>Moguri, dove sei finito?</figcaption></figure>

E da lì scopro che non era solo lui: su Eurosky erano arrivati tutti i record ma **nessuna immagine**, quindi avatar, banner, foto dei post, copertine di BookHive e pure la copertina del blog su standard.site.

La parte subdola è che quasi tutto continuava a vedersi lo stesso, perché Bluesky tiene le immagini in cache: senza quel pet probabilmente me ne sarei accorto settimane dopo, a cache scaduta, con mezzo profilo pieno di quadratini vuoti... e dal vecchio server non potevo riprenderle io, perché lì l'account viene disattivato (non cancellato, per fortuna!).

### La soluzione

Ho scritto al supporto di Eurosky e mi hanno risposto in un quarto d'ora circa (cosa non scontata, specie sotto le feste), indicandomi il [Missing Blobs Importer di PDS MOOver](https://pdsmoover.com/missing-blobs): ti colleghi, lui trova le immagini che mancano sul nuovo server e le reimporta dal vecchio. Ci ha messo circa un'ora e ne ha recuperate 602 su 603.

<figure class="post-figure"><img src="/img/migrazione-pds-eurosky/pdsmoover-missing-blobs.png" alt="Pagina «Missing Blobs» di PDS MOOver: «Expected blobs: 603 Imported blobs: 602», con un avviso in arancione che dice che non tutte le immagini sono state importate e di riprovare, magari dopo qualche ora, e un pulsante «Try again»"><figcaption>602 su 603, quasi un en plein</figcaption></figure>

E l'ultima? Ricontrollando poco dopo, su Eurosky c'erano tutte e 603, nessuna mancante: probabilmente era già lì e non andava importata, ma il perché preciso non l'ho capito (se lo sapete, illuminatemi!)

### Cosa ne ho imparato

Migrare il PDS è facile, ma non così liscio come spesso si lascia credere, quindi se ci state pensando:

- controllate che il vostro codice non abbia l'indirizzo del server scritto a mano;
- fate un backup prima;
- subito dopo la migrazione controllate che non manchino immagini (`com.atproto.repo.listMissingBlobs`), senza fidarvi di quello che vedete su Bluesky, che ve le mostra dalla cache;
- se mancano, PDS MOOver le recupera;
- rifate le password per app e i login sulle app che usate.

Per il resto è tutto come prima: stesso handle, stessi follower, stesse app... solo che adesso i miei dati stanno in Germania!
