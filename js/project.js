/* Halaman detail project: judul → gambar → deskripsi. Data dari data.js */
const $ = (id) => document.getElementById(id);
const slug = new URLSearchParams(location.search).get("p");
const i = PROJECTS.findIndex(p => p.slug === slug);

function render() {
  $("brand").textContent = PROFILE.shortName;
  $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${PROFILE.name}</span><span>${PROFILE.location}</span>`;
  if (i < 0) {
    $("post").innerHTML = `<h1>${ui("not_found")}</h1><p>${ui("not_found_text")}</p>`;
    return;
  }
  const p = PROJECTS[i];
  document.title = `${p.title} — ${PROFILE.shortName}`;
  const block = (b) => ({
    p: () => `<p>${t(b.text)}</p>`,
    h: () => `<h2>${t(b.text)}</h2>`,
    list: () => `<ul class="points">${t(b.items).map(x => `<li>${x}</li>`).join("")}</ul>`,
    image: () => `<figure><img src="${b.src}" alt="${t(b.caption) || p.title}" onerror="this.parentNode.remove()">${b.caption ? `<figcaption>${t(b.caption)}</figcaption>` : ""}</figure>`
  }[b.type] || (() => ""))();
  const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
  $("post").innerHTML = `
    <h1>${p.title}</h1>
    <p class="sub">${t(p.subtitle)}</p>
    <div class="cover wide" data-initial="${p.title.charAt(0)}"><img src="${p.cover}" alt="${p.title}" onerror="this.parentNode.classList.add('no-img');this.remove()"></div>
    <dl class="facts"><div><dt>${ui("period")}</dt><dd>${t(p.period)}</dd></div><div><dt>${ui("role")}</dt><dd>${t(p.role)}</dd></div></dl>
    <ul class="tags">${p.skills.map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="prose">${p.content.map(block).join("")}</div>
    ${(p.links || []).length ? `<div class="btns">${p.links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>` : ""}
    <nav class="pager">
      ${prev ? `<a href="project.html?p=${prev.slug}">&larr; ${prev.title}</a>` : "<span></span>"}
      ${next ? `<a href="project.html?p=${next.slug}">${next.title} &rarr;</a>` : "<span></span>"}
    </nav>`;
}
initLang(render);