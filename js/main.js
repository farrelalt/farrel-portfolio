/* Merender index.html dari data.js. Biasanya tidak perlu diedit. */
const $ = (id) => document.getElementById(id);
const tags = (arr) => `<ul class="tags">${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;
const noImg = "this.parentNode.classList.add('no-img');this.remove()";

function render() {
  $("brand").textContent = PROFILE.shortName;
  $("h-name").textContent = PROFILE.name;
  $("h-role").textContent = t(PROFILE.role);
  $("h-intro").textContent = t(PROFILE.intro);
  $("h-photo").innerHTML = `<div class="cover portrait" data-initial="${PROFILE.name.charAt(0)}"><img src="${PROFILE.photo}" alt="${PROFILE.name}" onerror="${noImg}"></div>`;

  $("about-text").innerHTML = PROFILE.about.map(x => `<p>${t(x)}</p>`).join("");
  $("stats").innerHTML = PROFILE.stats.map(s => `<div><b>${s.value}</b><span>${t(s.label)}</span></div>`).join("");
  $("education").innerHTML = EDUCATION.map(e => `<div class="row"><div class="when">${t(e.period)}</div><div><h3>${e.school}</h3><p>${t(e.degree)} · ${e.note}</p></div></div>`).join("");

  $("exp-list").innerHTML = EXPERIENCE.map(e => `
    <article class="row"><div class="when">${t(e.period)}</div>
    <div><h3>${t(e.title)}</h3><p class="org">${t(e.org)}</p>
    <ul class="points">${t(e.points).map(p => `<li>${p}</li>`).join("")}</ul>${tags(e.skills)}</div></article>`).join("");

  $("project-grid").innerHTML = PROJECTS.map(p => `
    <a class="card" href="project.html?p=${p.slug}">
      <div class="cover" data-initial="${p.title.charAt(0)}"><img src="${p.cover}" alt="${p.title}" loading="lazy" onerror="${noImg}"></div>
      <div class="card-body"><h3>${p.title}</h3><p class="sub">${t(p.subtitle)}</p><p>${t(p.summary)}</p>
      <p class="meta">${t(p.period)} · ${t(p.role)}</p>${tags(p.skills.slice(0, 4))}</div>
    </a>`).join("");
  $("business-grid").innerHTML = BUSINESSES.map(b => `
  <article class="business-card">
    <div class="business-card-body">
      <span class="business-category">${t(b.category)}</span>
      <h3>${b.name}</h3>
      <p>${t(b.description)}</p>

      <div class="business-links">
        ${b.instagram ? `
          <a href="${b.instagram}" target="_blank" rel="noopener" class="btn">
            Instagram ↗
          </a>` : ""}

        ${b.marketplace ? `
          <a href="${b.marketplace}" target="_blank" rel="noopener" class="btn ghost">
            Marketplace ↗
          </a>` : ""}
      </div>
    </div>
  </article>
`).join("");
  $("skill-list").innerHTML = SKILLS.map(s => `<div class="row"><div class="when">${t(s.name)}</div><div>${tags(s.items)}</div></div>`).join("");
  $("committee").innerHTML = COMMITTEES.map(c => `<div class="mini"><h4>${t(c.title)}</h4><p>${c.org} · ${t(c.period)}</p></div>`).join("");
  $("certs").innerHTML = CERTIFICATIONS.map(c => `<div class="mini"><h4>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.title}</a>` : c.title}</h4><p>${c.issuer} · ${t(c.period)}</p></div>`).join("");

  const links = [
  `<a class="btn" href="mailto:${PROFILE.email}">${PROFILE.email}</a>`,
  `<a class="btn ghost" href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`,
  `<a class="btn ghost" href="https://dribbble.com/althaf-farrel-nauval-athallah" target="_blank" rel="noopener">Dribbble</a>`
];

if (PROFILE.github) links.push(`<a class="btn ghost" href="${PROFILE.github}" target="_blank" rel="noopener">GitHub</a>`);
  if (PROFILE.cv) links.push(`<a class="btn ghost" href="${PROFILE.cv}" download>${ui("btn_cv")}</a>`);
  $("contact-links").innerHTML = links.join("");
  $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${PROFILE.name}</span><span>${PROFILE.location}</span>`;
}
initLang(render);