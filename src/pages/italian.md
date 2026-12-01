---
layout: archivio
lang: it-IT
# Each paginated page (/blog-0/, /blog-1/, ...) rendered with the same
# static title/sommario, which search engines flag as duplicate content
# across ~30 URLs. eleventyComputed re-renders these through the page's
# own (Liquid) engine per pagination instance, so each page gets a
# distinct title/description instead.
eleventyComputed:
  title: "{% if pagination.pageNumber > 0 %}Blog - pagina {{ pagination.pageNumber | plus: 1 }}{% else %}Blog{% endif %}"
  sommario: "Tutti i post del blog di Andrea Corinti: videogiochi, musica, film e serie, internet e fediverso, vita personale. All posts from the blog, in Italian and English.{% if pagination.pageNumber > 0 %} Pagina/page {{ pagination.pageNumber | plus: 1 }}.{% endif %}"
pagination: 
    data: collections.blogTutti
    size: 8
    alias: postita
permalink: "/blog-{{ pagination.pageNumber }}/"
---

<main id="main-content" class="tdbc-container">
  {% include 'categorie-nav.njk', attivo: 'tutti' %}
  <div class="tdbc-section">
    <ul class="post-grid">
      {%- for post in postita -%}
      {% include 'post-card.njk', post: post, indice: forloop.index, bandierina: true %}
      {%- endfor -%}
    </ul>
  </div>
  <div id="avanti-indietro">
    {% if pagination.href.previous %}<a href="{{ pagination.href.previous }}">PRECEDENTE&nbsp</a>{% endif %}| 
    {% if pagination.href.next %}<a href="{{ pagination.href.next }}">SUCCESSIVA</a>{% endif %}
   </div>
</main>

