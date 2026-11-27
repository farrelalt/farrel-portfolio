/* Sistem 2 bahasa. Teks website ada di data.js (format S("English", "Indonesia")),
   teks antarmuka (menu, tombol, judul section) ada di kamus UI di bawah. */
const UI = {
  en: {
    nav_about: "About", nav_exp: "Experience", nav_projects: "Projects", nav_businesses: "Businesses", nav_skills: "Skills", nav_contact: "Contact", nav_back: "← All projects",
    h_about: "About", h_exp: "Experience", h_projects: "Projects", h_businesses: "My Businesses", h_skills: "Skills", h_more: "Committees & Certificates", h_contact: "Contact",
    h_committee: "Committees", h_certs: "Certificates",
    btn_projects: "View projects", btn_contact: "Get in touch", btn_cv: "Download CV",
    contact_big: "Have a project in mind or want to chat? Send me an email.",
    period: "Period", role: "Role", not_found: "Project not found",
    not_found_text: "Check the slug in the URL, or go back to the project list.", business_intro: "Beyond my academic and professional projects, I also build and manage independent online businesses."
  },
  id: {
    nav_about: "Tentang", nav_exp: "Pengalaman", nav_projects: "Project", nav_businesses: "Bisnis", nav_skills: "Skill", nav_contact: "Kontak", nav_back: "← Semua project",
    h_about: "Tentang", h_exp: "Pengalaman", h_projects: "Project", h_businesses: "Bisnis Saya", h_skills: "Skill", h_more: "Kepanitiaan & Sertifikat", h_contact: "Kontak",
    h_committee: "Kepanitiaan", h_certs: "Sertifikat",
    btn_projects: "Lihat project", btn_contact: "Hubungi saya", btn_cv: "Unduh CV",
    contact_big: "Punya project atau ingin ngobrol? Kirim pesan ke email saya.",
    period: "Periode", role: "Peran", not_found: "Project tidak ditemukan",
    not_found_text: "Periksa slug di URL, atau kembali ke daftar project.", business_intro: "Selain mengerjakan project akademik dan profesional, saya juga membangun dan mengelola bisnis online secara mandiri."
  }
};

let LANG = "en";
try { LANG = localStorage.getItem("lang") || ((navigator.language || "").startsWith("id") ? "id" : "en"); } catch (e) {}

const S = (en, id) => ({ en, id: id === undefined ? en : id });                 // teks dua bahasa
const t = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[LANG] ?? v.en ?? "") : v;
const ui = (k) => UI[LANG][k];

function applyStatic() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = ui(el.dataset.i18n));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
}
function initLang(render) {
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
    LANG = b.dataset.lang;
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    applyStatic(); render();
  }));
  applyStatic(); render();
}