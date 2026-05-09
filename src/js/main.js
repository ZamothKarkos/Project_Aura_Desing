/* Studio Aura — minimal JS: smooth scroll, reveals, modal, form */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initYear() {
  const el = $("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initScrollIndicator() {
  const btn = $("[data-scroll-indicator]");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const next = $("#jornada");
    if (!next) return;
    next.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  });

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    btn.style.opacity = y > 40 ? "0" : "1";
    btn.style.pointerEvents = y > 40 ? "none" : "auto";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initSmoothAnchors() {
  const links = $$('a[href^="#"]');
  for (const a of links) {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href") || "";
      if (href === "#" || href.length < 2) return;
      const target = $(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", href);
    });
  }
}

function initHeaderState() {
  const header = $("[data-header]");
  if (!header) return;
  const onScroll = () => {
    const y = window.scrollY || 0;
    header.style.setProperty("--header-opaque", y > 10 ? "1" : "0");
    header.dataset.scrolled = y > 10 ? "true" : "false";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initReveals() {
  const els = $$(".reveal");
  if (els.length === 0) return;
  if (prefersReducedMotion()) {
    for (const el of els) el.classList.add("is-in");
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const ent of entries) {
        if (!ent.isIntersecting) continue;
        ent.target.classList.add("is-in");
        io.unobserve(ent.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
  );

  for (const el of els) io.observe(el);
}

function initTilt() {
  const card = $("[data-tilt]");
  if (!card) return;
  if (prefersReducedMotion()) return;

  const MAX = 6;
  let raf = 0;

  const onMove = (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -2 * MAX;
    const ry = (px - 0.5) * 2 * MAX;

    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
        2
      )}deg) translateZ(0)`;
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    });
  };

  card.addEventListener("mousemove", onMove);
  card.addEventListener("mouseleave", onLeave);
}

function initModal() {
  const modal = $("[data-modal]");
  if (!modal) return;
  const closeBtn = $("[data-modal-close]", modal);
  const img = $("[data-modal-img]", modal);
  const title = $("[data-modal-title]", modal);
  const desc = $("[data-modal-desc]", modal);
  const nextBtn = $("[data-modal-next]", modal);

  const cards = $$("[data-project]");
  if (cards.length === 0) return;

  const descriptions = {
    "Apartamento Jardins":
      "Paleta noir com luz indireta e volumes limpos. Materiais escolhidos para envelhecer bem e manter a atmosfera.",
    "Suíte Paulista":
      "Texturas com baixo ruído visual e contraste controlado. Um espaço feito para desacelerar.",
    "Cozinha Privada":
      "Linhas retas e ergonomia. Bancadas e ferragens definem uma presença silenciosa, sem excessos.",
    "Hall & Galeria":
      "Ritmo de luz e sombra guiando a circulação. A entrada funciona como uma antecâmara do restante do apartamento.",
    "Boutique Hotel":
      "Materiais profundos, sensação tátil e iluminação de camada. Conforto com rigor.",
    "Living Contemporâneo":
      "Proporções cuidadosas e marcenaria precisa. A sala vira um palco para a vida cotidiana.",
    "Office Lounge":
      "Conforto e discrição em um espaço de pausa. Acústica e textura como base do projeto."
  };

  let idx = 0;

  const openAt = (i) => {
    idx = (i + cards.length) % cards.length;
    const card = cards[idx];
    const t = card.getAttribute("data-title") || "Projeto";
    const mediaImg = $("img", card);
    const src = mediaImg ? mediaImg.getAttribute("src") : "";

    if (img) {
      img.src = src || "";
      img.alt = mediaImg ? mediaImg.alt : "";
    }
    if (title) title.textContent = t;
    if (desc) desc.textContent = descriptions[t] || "Projeto autoral com curadoria de materiais, luz e proporção.";

    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  };

  const close = () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  };

  cards.forEach((card, i) => {
    const hit = $(".project__hit", card) || card;
    hit.addEventListener("click", () => openAt(i));
  });

  closeBtn?.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    // Clicking the backdrop closes. Clicking inside keeps open.
    if (e.target === modal) close();
  });

  nextBtn?.addEventListener("click", () => openAt(idx + 1));

  window.addEventListener("keydown", (e) => {
    if (!(modal.open || modal.hasAttribute("open"))) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") openAt(idx + 1);
    if (e.key === "ArrowLeft") openAt(idx - 1);
  });
}

function initForm() {
  const form = $("[data-form]");
  if (!form) return;
  const toast = $("[data-toast]", form);

  const setError = (name, msg) => {
    const el = $(`[data-error-for="${name}"]`, form);
    if (el) el.textContent = msg || "";
  };

  const read = (name) => String(new FormData(form).get(name) || "").trim();

  const validate = () => {
    const nome = read("nome");
    const email = read("email");
    const tipo = read("tipo");
    const mensagem = read("mensagem");

    let ok = true;
    setError("nome", "");
    setError("email", "");
    setError("tipo", "");
    setError("mensagem", "");
    if (toast) toast.textContent = "";

    if (nome.length < 2) {
      setError("nome", "Informe seu nome.");
      ok = false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("email", "Informe um e-mail válido.");
      ok = false;
    }
    if (tipo.length < 3) {
      setError("tipo", "Descreva o tipo de projeto.");
      ok = false;
    }
    if (mensagem.length < 12) {
      setError("mensagem", "Conte um pouco mais sobre o contexto.");
      ok = false;
    }
    return ok;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      nome: read("nome"),
      email: read("email"),
      tipo: read("tipo"),
      mensagem: read("mensagem")
    };

    const subject = encodeURIComponent("Contato — Studio Aura");
    const body = encodeURIComponent(
      `Nome: ${payload.nome}\nE-mail: ${payload.email}\nTipo: ${payload.tipo}\n\nMensagem:\n${payload.mensagem}\n`
    );
    window.location.href = `mailto:contato@studioaura.com.br?subject=${subject}&body=${body}`;

    if (toast) toast.textContent = "Mensagem pronta no seu e-mail.";
    form.reset();
  });
}

initYear();
initHeaderState();
initScrollIndicator();
initSmoothAnchors();
initReveals();
initTilt();
initModal();
initForm();

