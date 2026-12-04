const standardSite = require("../../../plugins/standard-site/lib");

module.exports = {
  permalink: "/posts/{{ page.fileSlug | downcase }}/",
  tags: ["english"],
  eleventyComputed: {
    // Record Standard.site del post ({ rkey, uri }) o null: decide
    // plugins/standard-site/lib.js (post dal giorno di attivazione in poi,
    // più i vecchi con `standardSite: true`). base.njk ne fa il <link>.
    standardSiteDoc: (data) => standardSite.documentRef(data),
  },
};
