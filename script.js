/* ===== Balaka's Cup — script ===== */
const WHATSAPP = "5581988405357";
const EVENT_START = new Date("2027-03-05T08:00:00-03:00");

const waMsgs = {
  default: "Olá! Vim pelo site e quero me inscrever na Balaka's Cup 🏐🔥",
  parceiro: "Olá! Vim pelo site da Balaka's Cup e quero ser parceiro do torneio.",
  duvida: "Olá! Vim pelo site da Balaka's Cup e estou com uma dúvida:",
};
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(waMsgs[el.dataset.wa] || waMsgs.default);
  el.target = "_blank";
  el.rel = "noopener";
});

/* ----- Parceiros ----- */
const partners = [
  { name: "Belém Beach", info: "Arena de esportes de areia · sede do torneio", ig: "belembeach", color: "#0f6b52", mark: "BB" },
  { name: "Radix Contabilidade", info: "Assessoria contábil, fiscal e RH", ig: "radixcontabilidade", color: "#2f9e44", mark: "R" },
  { name: "Tenório Advocacia", info: "Escritório de advocacia", ig: "tenorio.advocacia1", color: "#1f2a44", mark: "T" },
  { name: "Alugue Climatizador", info: "Aluguel de climatizadores", ig: "alugueclimatizador", color: "#0e7490", mark: "AC" },
  { name: "LabCenter", info: "Assistência técnica", color: "#334155", mark: "LC" },
  { name: "Nocthélis", info: "Parceiro oficial", color: "#1e3a8a", mark: "N" },
  { name: "Naveia", info: "Parceiro oficial", color: "#57534e", mark: "NV" },
  { name: "Macarrão para o Povo", info: "Gastronomia", color: "#1d4ed8", mark: "MP" },
  { name: "MV Seminovos", info: "Veículos seminovos", color: "#3f3f46", mark: "MV" },
  { name: "RecPlay", info: "Parceiro oficial", color: "#0369a1", mark: "RP" },
  { name: "iFox", info: "Parceiro oficial", color: "#ea580c", mark: "iF" },
  { name: "@riquelme.dev", info: "Sites, sistemas e identidade visual", ig: "riquelme.dev", color: "#ff5a00", mark: "{RD}", dev: true },
];

const partnersEl = document.getElementById("partners");
if (partnersEl) {
  partnersEl.innerHTML = partners
    .map((p) => {
      const tag = p.ig ? "a" : "div";
      const attrs = p.ig ? ` href="https://www.instagram.com/${p.ig}/" target="_blank" rel="noopener"` : "";
      return `<${tag} class="partner reveal${p.dev ? " partner--dev" : ""}"${attrs}>
        <span class="partner__mark" style="background:${p.color}">${p.mark}</span>
        <span><b>${p.name}</b><small>${p.info}</small></span>
      </${tag}>`;
    })
    .join("");
}

/* ----- Header / menu ----- */
const header = document.querySelector(".header");
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ----- Contagem regressiva ----- */
const cd = document.getElementById("countdown");
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const diff = EVENT_START - new Date();
  if (diff <= 0) {
    cd.innerHTML = '<div style="min-width:auto;padding:12px 20px"><b style="font-size:1.4rem">É HOJE! BORA PRA AREIA 🔥</b></div>';
    return clearInterval(timer);
  }
  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff / 36e5) % 24);
  const m = Math.floor((diff / 6e4) % 60);
  const s = Math.floor((diff / 1e3) % 60);
  cd.querySelector('[data-cd="d"]').textContent = d;
  cd.querySelector('[data-cd="h"]').textContent = pad(h);
  cd.querySelector('[data-cd="m"]').textContent = pad(m);
  cd.querySelector('[data-cd="s"]').textContent = pad(s);
}
const timer = setInterval(tick, 1000);
tick();

/* ----- Formulário -> WhatsApp ----- */
document.getElementById("waForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const nome = f.get("nome").trim();
  const dupla = f.get("dupla").trim();
  const msg = [
    "Olá! Quero me inscrever na *Balaka's Cup* 🏐🔥",
    "",
    `*Nome:* ${nome}`,
    `*Dupla:* ${dupla || "ainda não tenho dupla"}`,
    `*Categoria:* ${f.get("categoria")}`,
    `*Nível:* ${f.get("nivel")}`,
  ].join("\n");
  window.open(waLink(msg), "_blank", "noopener");
});

/* ----- Animações de entrada ----- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

/* ----- Contadores ----- */
const countIO = new IntersectionObserver((entries) =>
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const end = +el.dataset.count;
    const suf = el.dataset.suffix || "";
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString("pt-BR") + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countIO.unobserve(el);
  })
);
document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

/* ----- Reels: carregam e tocam só quando aparecem ----- */
const vidIO = new IntersectionObserver((entries) =>
  entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      const src = v.querySelector("source[data-src]");
      if (src) { src.src = src.dataset.src; src.removeAttribute("data-src"); v.load(); }
      v.play().catch(() => {});
    } else v.pause();
  }), { threshold: 0.35 });
document.querySelectorAll("[data-lazy-video]").forEach((v) => vidIO.observe(v));

/* ----- Lightbox ----- */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
document.querySelectorAll(".m-item").forEach((b) =>
  b.addEventListener("click", () => {
    lbImg.src = b.dataset.full;
    lbImg.alt = b.querySelector("img").alt;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  })
);
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

document.getElementById("ano").textContent = new Date().getFullYear();
