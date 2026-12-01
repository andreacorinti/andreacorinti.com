---
layout: archivio
lang: it-IT
eleventyComputed:
  title: "{% if pagination.pageNumber > 0 %}Xabologia - pagina {{ pagination.pageNumber | plus: 1 }}{% else %}Xabologia{% endif %}"
  sommario: "Post personali dal blog di Andrea Corinti: vita da italiano in giro per l'Europa, bilanci di fine anno e storia del blog. Personal posts, about life and this blog.{% if pagination.pageNumber > 0 %} Pagina/page {{ pagination.pageNumber | plus: 1 }}.{% endif %}"
pagination:
    data: collections.categoria_xabologia
    size: 8
    alias: postita
    reverse: true
permalink: "/categoria/xabologia-{{ pagination.pageNumber }}/"
---

<main id="main-content" class="tdbc-container">
  {% include 'categorie-nav.njk', attivo: 'xabologia' %}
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
