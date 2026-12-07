/* =========================================================
   SMOD — en-tête et pied de page communs + petites interactions
   Pour modifier le menu ou le pied de page : éditer CE fichier,
   toutes les pages sont mises à jour.
   ========================================================= */

const SITE = {
  email: "contact@smod.ma",          // [À compléter] adresse réelle
  phone: "",                         // [À compléter] ex. "+212 5 22 00 00 00" — vide = masqué
  address: "",                       // [À compléter] ex. "Siège : ..., Casablanca" — vide = masqué
  social: {                          // laisser "" pour masquer un réseau
    facebook: "",
    linkedin: "",
    youtube: "",
  },
};

const NAV = [
  { href: "index.html", label: "Accueil", id: "accueil" },
  { href: "a-propos.html", label: "La société", id: "a-propos" },
  { href: "evenements.html", label: "Congrès & Événements", id: "evenements" },
  { href: "ressources.html", label: "Ressources", id: "ressources" },
  { href: "patients.html", label: "Espace patients", id: "patients" },
  { href: "contact.html", label: "Contact", id: "contact" },
];

const LOGO = `
<svg viewBox="0 0 48 48" aria-hidden="true">
  <rect width="48" height="48" rx="11" fill="#0f2a44"/>
  <path d="M24 7 L29 19 L41 24 L29 29 L24 41 L19 29 L7 24 L19 19 Z" fill="none" stroke="#c8973b" stroke-width="2"/>
  <path d="M18 31c0-6 12-6 12-12 0-3-2.5-5-6-5s-6 2-6 4.5" fill="none" stroke="#2fc1b2" stroke-width="3" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="2.2" fill="#fff"/>
</svg>`;

function renderHeader() {
  const page = document.body.dataset.page;
  const links = NAV.map(
    (n) =>
      `<li><a href="${n.href}"${n.id === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`
  ).join("");

  return `
  <a class="skip-link" href="#main">Aller au contenu</a>
  <div class="topbar">
    <div class="container">
      <span>Société savante marocaine dédiée aux cancers digestifs</span>
      <span><a href="mailto:${SITE.email}">${SITE.email}</a></span>
    </div>
  </div>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="index.html" aria-label="SMOD — Accueil">
        ${LOGO}
        <span class="brand-text">
          <strong>SMOD</strong>
          <span>Société Marocaine d'Oncologie Digestive</span>
        </span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Ouvrir le menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <nav class="nav" id="main-nav" aria-label="Navigation principale">
        <ul>
          ${links}
          <li><a class="btn btn-primary" href="adhesion.html">Adhérer</a></li>
        </ul>
      </nav>
    </div>
  </header>`;
}

function socialLinks() {
  const names = { facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube" };
  const links = Object.entries(SITE.social)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener">${names[k]}</a>`);
  return links.length ? `<li style="margin-top:.8rem">${links.join(" · ")}</li>` : "";
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" style="color:#fff">
            ${LOGO}
            <span class="brand-text"><strong style="color:#fff">SMOD</strong>
            <span style="color:#9fb2c4">Société Marocaine d'Oncologie Digestive</span></span>
          </a>
          <p style="margin-top:1rem">Promouvoir l'excellence, la formation et la recherche
          dans la prise en charge multidisciplinaire des cancers digestifs au Maroc.</p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Membres</h4>
          <ul>
            <li><a href="adhesion.html">Devenir membre</a></li>
            <li><a href="ressources.html">Référentiels</a></li>
            <li><a href="evenements.html">Agenda</a></li>
            <li><a href="mentions-legales.html">Mentions légales</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            ${SITE.address ? `<li>${SITE.address}</li>` : ""}
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            ${SITE.phone ? `<li>${SITE.phone}</li>` : ""}
            ${socialLinks()}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} SMOD — Tous droits réservés.</span>
        <span>Les informations de ce site ne remplacent pas l'avis d'un médecin.</span>
      </div>
    </div>
  </footer>`;
}

function initNav() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

/* Compte à rebours vers le prochain congrès : <div class="countdown" data-date="2027-05-14T09:00:00"> */
function initCountdown() {
  document.querySelectorAll(".countdown[data-date]").forEach((el) => {
    const target = new Date(el.dataset.date).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      el.innerHTML = `
        <div><b>${d}</b><small>jours</small></div>
        <div><b>${h}</b><small>heures</small></div>
        <div><b>${m}</b><small>min</small></div>`;
    };
    tick();
    setInterval(tick, 30000);
  });
}

/* Filtres de la page Ressources */
function initFilters() {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  const items = document.querySelectorAll("[data-cat]");
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    bar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    const cat = b.dataset.filter;
    items.forEach((it) => {
      it.hidden = cat !== "all" && it.dataset.cat !== cat;
    });
  });
}

/* Formulaires : sans backend (GitHub Pages), on ouvre le client mail.
   Pour un vrai envoi, remplacer par Formspree : <form action="https://formspree.io/f/XXXX" method="POST"> */
function initMailForms() {
  document.querySelectorAll("form[data-mailto]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (form.getAttribute("action")) return; // Formspree configuré
      e.preventDefault();
      const data = new FormData(form);
      const subject = form.dataset.subject || "Message depuis le site SMOD";
      const body = [...data.entries()].map(([k, v]) => `${k} : ${v}`).join("\n");
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });
}

/* ?brouillon dans l'URL : afficher les éléments [À compléter] (mémorisé pour la session) */
if (new URLSearchParams(location.search).has("brouillon")) sessionStorage.setItem("smod-brouillon", "1");
if (sessionStorage.getItem("smod-brouillon")) document.documentElement.classList.add("show-todo");

document.getElementById("site-header").innerHTML = renderHeader();
document.getElementById("site-footer").innerHTML = renderFooter();
initNav();
initCountdown();
initFilters();
initMailForms();
