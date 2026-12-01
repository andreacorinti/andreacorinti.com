---
layout: archivio
lang: it-IT
eleventyComputed:
  title: "{% if pagination.pageNumber > 0 %}Movies, TV & Fumettame - pagina {{ pagination.pageNumber | plus: 1 }}{% else %}Movies, TV & Fumettame{% endif %}"
  sommario: "Post su film, serie tv, anime, fumetti e libri dal blog di Andrea Corinti: recensioni, finali spiegati e impressioni. Posts about movies, TV, anime and comics.{% if pagination.pageNumber > 0 %} Pagina/page {{ pagination.pageNumber | plus: 1 }}.{% endif %}"
pagination:
    data: collections["categoria_film-serie"]
    size: 8
    alias: postita
    reverse: true
permalink: "/categoria/film-serie-{{ pagination.pageNumber }}/"
---

<main id="main-content" class="tdbc-container">
  {% include 'categorie-nav.njk', attivo: 'film-serie' %}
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
