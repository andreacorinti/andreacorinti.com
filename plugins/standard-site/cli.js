#!/usr/bin/env node
// Comandi a mano per Standard.site (vedi lib.js):
//
//   npm run standard-site:dry
//     Dopo una build (npm run build): legge .standard-site/manifest.json,
//     controlla i TID e confronta con i record già sul PDS (sola lettura,
//     nessun login). Stampa cosa il deploy di produzione creerebbe o
//     aggiornerebbe. Non scrive niente.
//
//   npm run standard-site:publication            (mostra il record e basta)
//   npm run standard-site:publication -- --yes   (lo crea o lo aggiorna)
//     Crea il record site.standard.publication del blog inglese. Credenziali
//     da ATP_IDENTIFIER e ATP_APP_PASSWORD (password per app). L'AT-URI
//     stampato va in src/_data/standardSiteConfig.json (publicationUri).

const fs = require("fs");
const path = require("path");
const site = require("./lib");

const PUBLICATION = {
  $type: "site.standard.publication",
  url: site.config.url,
  name: "Andrea Corinti (Xab) – English posts",
  description:
    "Posts in English from Andrea Corinti's blog: internet, video games, music and other chatter from an Italian Web World citizen.",
  preferences: { showInDiscover: true },
};
const ICON = path.join(__dirname, "../../src/img/avatar-publication.jpg");

async function dry() {
  if (!fs.existsSync(site.MANIFEST)) {
    console.error("Manifest non trovato: prima lancia `npm run build`.");
    process.exit(1);
  }
  const manifest = JSON.parse(fs.readFileSync(site.MANIFEST, "utf8"));
  console.log(`Publication: ${manifest.publicationUri || "(vuota: nessun record verrebbe creato)"}`);
  console.log(`Attivo dal: ${site.config.activeFrom}\n`);

  const errors = site.validate(manifest);
  for (const d of manifest.documents) {
    const n = site.decodeTid(d.rkey);
    const when = new Date(Number((n >> 10n) / 1000n)).toISOString();
    console.log(`TID ${d.rkey}  ${d.rkey.length} caratteri, primo bit ${n >> 63n}, istante ${when}, clock ${n & 0x3ffn}`);
  }
  if (errors.length) {
    console.error(`\nERRORI:\n  ${errors.join("\n  ")}`);
    process.exit(1);
  }
  if (!manifest.documents.length) {
    console.log("Nessun documento nel manifest.");
    return;
  }

  let actions = manifest.documents.map((d) => ({ ...d, action: "?" }));
  let orphans = [];
  try {
    const pds = await site.resolvePds(site.config.did);
    ({ actions, orphans } = await site.plan(manifest, pds));
  } catch (err) {
    console.warn(`\n(PDS non raggiungibile, niente confronto: ${err.message})`);
  }
  console.log("");
  for (const a of actions) {
    console.log(`${a.action.padEnd(9)} ${a.uri}\n          ${site.config.url}${a.record.path}  «${a.record.title}»`);
  }
  for (const o of orphans) console.log(`orfano    ${o.uri} ${o.value.path}`);
  if (process.argv.includes("--json")) console.log(`\n${JSON.stringify(actions.map((a) => a.record), null, 2)}`);
  console.log("\nProva a secco: nessuna scrittura.");
}

async function publication() {
  const write = process.argv.includes("--yes");
  console.log(JSON.stringify({ ...PUBLICATION, icon: `(blob da ${path.relative(process.cwd(), ICON)})` }, null, 2));
  if (!write) {
    console.log("\nNiente scritto. Per crearla: npm run standard-site:publication -- --yes");
    return;
  }
  const { ATP_IDENTIFIER, ATP_APP_PASSWORD } = process.env;
  if (!ATP_IDENTIFIER || !ATP_APP_PASSWORD) {
    console.error("Servono ATP_IDENTIFIER e ATP_APP_PASSWORD nell'ambiente.");
    process.exit(1);
  }
  const pds = await site.resolvePds(site.config.did);
  const token = await site.login(pds, ATP_IDENTIFIER, ATP_APP_PASSWORD);
  const { blob } = await site.xrpc(pds, "com.atproto.repo.uploadBlob", {
    token,
    raw: fs.readFileSync(ICON),
    contentType: "image/jpeg",
  });
  const record = { ...PUBLICATION, icon: blob };

  // Rilanciandolo non crea doppioni: se c'è già una publication con lo
  // stesso url la aggiorna.
  const existing = (await site.listAll(pds, "site.standard.publication")).find(
    (r) => r.value && r.value.url === PUBLICATION.url
  );
  let uri;
  if (existing) {
    const rkey = existing.uri.split("/").pop();
    ({ uri } = await site.xrpc(pds, "com.atproto.repo.putRecord", {
      token,
      body: { repo: site.config.did, collection: "site.standard.publication", rkey, record },
    }));
    console.log("\nAggiornata.");
  } else {
    ({ uri } = await site.xrpc(pds, "com.atproto.repo.createRecord", {
      token,
      body: { repo: site.config.did, collection: "site.standard.publication", record },
    }));
    console.log("\nCreata.");
  }
  console.log(`AT-URI: ${uri}\nMettilo in src/_data/standardSiteConfig.json come publicationUri.`);
}

const cmd = process.argv[2];
const run = { dry, publication }[cmd];
if (!run) {
  console.error("Uso: cli.js dry [--json] | cli.js publication [--yes]");
  process.exit(1);
}
run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
