// Plugin Netlify locale (niente da npm): dopo ogni deploy di produzione
// riuscito pubblica i record site.standard.document dei post inglesi
// elencati da 11ty in .standard-site/manifest.json (vedi lib.js).
//
// Regole di sicurezza, come plugins/indexnow:
// - gira in onSuccess: se la build fallisce non parte affatto;
// - solo sul contesto "production" (niente anteprime/branch deploy, niente
//   build locali: in locale c'è `npm run standard-site:dry`);
// - credenziali solo da variabili d'ambiente Netlify: ATP_IDENTIFIER (handle)
//   e ATP_APP_PASSWORD (password per app, non quella dell'account);
// - scrive solo i record nuovi o cambiati, mai cancella: gli orfani (record
//   della publication che nessun post reclama più) finiscono solo nel log;
// - qualunque errore finisce nel log come avviso: la build resta verde.

const fs = require("fs");
const site = require("./lib");

module.exports = {
  async onSuccess() {
    const log = (msg) => console.log(`Standard.site: ${msg}`);
    try {
      if (process.env.CONTEXT !== "production") {
        log(`contesto "${process.env.CONTEXT || "sconosciuto"}", salto (solo production)`);
        return;
      }
      if (!fs.existsSync(site.MANIFEST)) {
        log("manifest non trovato, salto");
        return;
      }
      const manifest = JSON.parse(fs.readFileSync(site.MANIFEST, "utf8"));
      if (!manifest.publicationUri) {
        log("publicationUri vuoto in standardSiteConfig.json, salto");
        return;
      }
      const errors = site.validate(manifest);
      if (errors.length) {
        log(`manifest non valido, non scrivo niente:\n  ${errors.join("\n  ")}`);
        return;
      }
      const { ATP_IDENTIFIER, ATP_APP_PASSWORD } = process.env;
      if (!ATP_IDENTIFIER || !ATP_APP_PASSWORD) {
        log("ATP_IDENTIFIER o ATP_APP_PASSWORD mancanti, salto");
        return;
      }

      const pds = await site.resolvePds(site.config.did);
      const { actions, orphans } = await site.plan(manifest, pds);
      const todo = actions.filter((a) => a.action !== "unchanged");
      for (const o of orphans) log(`orfano (non lo tocco): ${o.uri} ${o.value.path}`);
      if (!todo.length) {
        log(`${actions.length} record, tutti già aggiornati`);
        return;
      }

      const token = await site.login(pds, ATP_IDENTIFIER, ATP_APP_PASSWORD);
      for (const a of todo) {
        await site.xrpc(pds, "com.atproto.repo.putRecord", {
          token,
          body: { repo: site.config.did, collection: site.COLLECTION, rkey: a.rkey, record: a.record },
        });
        log(`${a.action === "create" ? "creato" : "aggiornato"} ${a.uri} ${a.record.path}`);
      }
    } catch (err) {
      console.warn(`Standard.site: errore, nessun effetto sulla build: ${err.message}`);
    }
  },
};
