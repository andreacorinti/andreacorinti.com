---
layout: page
title: Dichiarazione di accessibilità
description: "Quanto è accessibile questo sito, come l'ho verificato e cosa fare se qualcosa non va"
sommario: "La dichiarazione di accessibilità di andreacorinti.com: obiettivo WCAG 2.2 livello AA, come è stato verificato e come segnalare un problema."
lang: it-IT
translation: /en/accessibility/
permalink: /accessibilita/
---

Questo sito è casa mia, ma vorrei che ci si potesse entrare tutti senza dover scavalcare la finestra: chi legge con un lettore di schermo, chi naviga solo con la tastiera, chi ingrandisce tutto al 200% o chi ha semplicemente uno schermo piccolo e una connessione ballerina (ci sono passato anch'io, in giro per l'Europa).

## Obiettivo

L'obiettivo è rispettare le **WCAG 2.2 al livello AA**, cioè le linee guida del W3C che di fatto fanno da riferimento per l'accessibilità del web, anche per la normativa europea e italiana.

## Stato

Il sito è **parzialmente conforme** alle WCAG 2.2 livello AA: i requisiti li rispetta quasi tutti, ma non me la sento di garantirlo per ogni singola pagina (vedi i problemi noti qui sotto), e poi ci sono i contenuti di terzi, che non posso controllare io.

## Come l'ho verificato

È un'autovalutazione, fatta il 28 novembre 2026 sulla versione pubblicata del sito, in tema scuro e in tema chiaro:

- **axe-core** (4.14) su tutte le pagine del sito, una per una, più **Lighthouse** (12) sulle pagine principali;
- controllo a mano di contrasto dei colori, struttura dei titoli, testi alternativi delle immagini, link, tabelle e note a piè di pagina;
- navigazione solo da **tastiera** (ordine del focus, focus sempre visibile, link «Vai al contenuto»), zoom al 200% e schermo largo 320 pixel;
- prova con il lettore di schermo **Orca** su Linux, con Firefox, su home, post, capitoli dei saggi e pagine «chi sono» in italiano e in inglese;
- gli EPUB scaricabili dei saggi controllati con **epubcheck**.

Niente widget o «overlay» di accessibilità (quelli che promettono di sistemare tutto con un pulsantino): le correzioni stanno direttamente nel codice del sito.

## Cosa ho sistemato

Durante la verifica ho corretto, tra le altre cose:

- un titolo per tutti i video e i post incorporati, così un lettore di schermo sa cosa sono;
- colori del tema chiaro e indicatori di focus che non avevano abbastanza contrasto;
- le GIF animate nei post, che ora si possono nascondere, e le animazioni che non si fermavano mai;
- blocchi di codice raggiungibili da tastiera e note a piè di pagina con un nome comprensibile;
- testi alternativi per le immagini dei saggi, compresi i grafici con i loro dati, anche negli EPUB;
- i testi dell'interfaccia in inglese nelle pagine in inglese, e niente più link che aprono nuove schede senza dirlo.

## Problemi noti

Quelli che ho trovato li ho sistemati, ma il blog ha più di dieci anni di post: le pagine le ho controllate tutte con gli strumenti automatici, a mano (con la tastiera e con Orca) invece solo un campione, quindi qualcosa nei post più vecchi può ancora essermi scappato, ed è per questo che dico «parzialmente» finché non li avrò passati tutti

(e se ne trovate uno, scrivetemi, vedi sotto!)

## Contenuti di terzi

Alcune cose arrivano da fuori e non dipendono da me:

- **video e brani incorporati** (YouTube, Spotify, Bandcamp e simili): il loro player lo fanno loro, io ci aggiungo solo un titolo;
- **commenti dal fediverso e da Bluesky** in fondo ai post, e i post di Mastodon, Misskey e Bluesky incorporati nel testo: se qualcuno pubblica un'immagine senza descrizione, la vedrete così anche qui;
- **GIF ospitate su altri siti** nei post più vecchi: si possono nascondere col pulsantino sopra ognuna, ma il file resta loro;
- **gli avatar dei commenti archiviati** dei vecchi post, che sono solo decorativi (il nome di chi ha commentato sta lì accanto).

## Segnalare un problema

Se qualcosa non funziona con il vostro lettore di schermo, con la tastiera o in qualsiasi altro modo, scrivetemi dal [modulo dei contatti](/contact/), oppure mandatemi un messaggio [su Mastodon](https://mastodon.social/@Xabacadabra) o [su Bluesky](https://bsky.app/profile/andreacorinti.com): ditemi in che pagina e cosa succede, e lo sistemo appena posso.

## Date

- Verifica: 28 novembre 2026
- Ultimo aggiornamento di questa pagina: 28 novembre 2026
