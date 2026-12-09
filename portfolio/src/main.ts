import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./estilo.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const $ = <T extends Element = HTMLElement>(s: string, raiz: ParentNode = document) => raiz.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, raiz: ParentNode = document) => Array.from(raiz.querySelectorAll(s)) as T[];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const formato = new Intl.NumberFormat("pt-BR");

/* Barras do mini painel comercial (valores inventados, só forma) */
function montarMiniPainel() {
  const g = $<SVGGElement>(".mp-barras");
  const alturas = [92, 104, 118, 130, 112, 116, 124, 128, 140, 134, 132, 126];
  const largura = 26, passo = 39.5, base = 296;
  g.innerHTML = alturas
    .map((h, i) => {
      const x = 52 + i * passo;
      const classe = i === alturas.length - 1 ? ' class="proj"' : "";
      return `<rect${classe} x="${x}" y="${base - h}" width="${largura}" height="${h}" rx="5" />`;
    })
    .join("");
}
montarMiniPainel();

/* LinkedIn ainda sem endereço: o botão avisa em vez de levar a lugar nenhum */
$$<HTMLAnchorElement>('[data-falta="linkedin"]').forEach((a) => {
  a.textContent = "LinkedIn em breve";
  a.setAttribute("aria-disabled", "true");
  a.addEventListener("click", (e) => e.preventDefault());
});

function preencherNumeros() {
  $$(".numero__valor").forEach((el) => {
    el.textContent = (el.dataset.mais ?? "") + formato.format(Number(el.dataset.ate)) + (el.dataset.fim ?? "");
  });
}

if (calmo) {
  document.documentElement.classList.add("sem-movimento");
  preencherNumeros();
} else {
  iniciarMovimento();
}

function iniciarMovimento() {
  /* Rolagem suave ligada ao relógio do GSAP */
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { lenis: Lenis }).lenis = lenis;

  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const alvo = a.getAttribute("href")!;
      if (alvo.length < 2) return;
      e.preventDefault();
      lenis.scrollTo(alvo, { duration: 1.6 });
    });
  });

  /* Topo e barra de progresso */
  const topo = $(".topo");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (st) => {
      topo.classList.toggle("solido", st.scroll() > 40);
      gsap.set(".progresso span", { scaleX: st.progress });
    },
  });

  cursorEImas();
  introducao(lenis);
  cenaVirada();
  numeros();
  projetos();
  metodo();
  faixas();
  contato();
}

/* Contador de 0 a 100, marca que se desenha e cortina que sobe */
function introducao(lenis: Lenis) {
  return new Promise<void>((pronto) => {
    lenis.stop();
    document.body.classList.add("travado");
    const titulo = new SplitText(".titulo-cinetico .linha", { type: "words", mask: "words" });
    const conta = { v: 0 };
    gsap.set(".abertura__sub, .abertura__acoes, .rotulo", { autoAlpha: 0, y: 24 });
    gsap.set(".sublinhado path", { drawSVG: "0%" });
    gsap.set(".topo", { autoAlpha: 0, y: -20 });
    gsap.set(".selo", { autoAlpha: 0, scale: 0.6 });
    gsap.set(".arte__planilha .traco", { drawSVG: "0%" });
    gsap.set(".arte__formula, .arte__erro, .arte__grafico", { autoAlpha: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("travado");
        lenis.start();
        pronto();
      },
    });
    tl.from(".carregando .marca-anel", { drawSVG: "0%", duration: 1.3, ease: "power2.inOut" }, 0)
      .from(".carregando .marca-centro", { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 0.6)
      .from(".carregando__nome", { autoAlpha: 0, x: -12, duration: 0.6 }, 0.4)
      .to(conta, {
        v: 100, duration: 1.5, ease: "power2.inOut",
        onUpdate: () => { $(".carregando__conta").textContent = String(Math.round(conta.v)); },
      }, 0)
      .to(".carregando", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.7)
      .set(".carregando", { display: "none" })
      .call(artePlanilhaLoop, [], 1.9)
      .from(titulo.words, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.07 }, 2.1)
      .to(".sublinhado path", { drawSVG: "100%", duration: 0.8, ease: "power2.inOut" }, 2.8)
      .to(".rotulo", { autoAlpha: 1, y: 0, duration: 0.6 }, 2.3)
      .to(".abertura__sub, .abertura__acoes", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 2.7)
      .to(".topo", { autoAlpha: 1, y: 0, duration: 0.7 }, 2.9);

    /* A abertura sai devagar quando a rolagem começa */
    gsap.to(".abertura__texto", {
      yPercent: -18, autoAlpha: 0.2, ease: "none",
      scrollTrigger: { trigger: ".abertura", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".abertura__arte", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: ".abertura", start: "top top", end: "bottom top", scrub: true },
    });
  });
}

/* A planilha se desenha, mostra os erros e vira gráfico, em ciclo */
function artePlanilhaLoop() {
  const planilha = ".arte__planilha";
  const tracosPlanilha = $$(".arte__planilha .traco");
  const barras = $$(".arte__grafico .barra");
  gsap.set(".arte__grafico", { autoAlpha: 0 });
  gsap.set(".selo", { autoAlpha: 0, scale: 0.6 });

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
  tl.set(planilha, { autoAlpha: 1, scale: 1, transformOrigin: "50% 50%" })
    .set(".arte__grafico", { autoAlpha: 0 })
    .fromTo(tracosPlanilha, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.1, stagger: 0.08, ease: "power2.inOut" })
    .fromTo(".arte__formula", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, "-=0.3")
    .fromTo(".arte__erro", { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.25, ease: "back.out(3)" })
    .to(".arte__erro", { autoAlpha: 0.25, duration: 0.12, repeat: 3, yoyo: true })
    .to(planilha, { autoAlpha: 0, scale: 0.92, duration: 0.6, ease: "power2.in" }, "+=0.5")
    .set(".arte__grafico", { autoAlpha: 1 })
    .fromTo(".arte__grafico > path.traco", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6 })
    .fromTo(barras, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.8, stagger: 0.08, ease: "back.out(1.6)" }, "-=0.2")
    .fromTo(".tendencia", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "power2.inOut" }, "-=0.3")
    .fromTo(".tendencia-ponto", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(4)" })
    .to(".selo", { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(2.4)" }, "<")
    .to(".selo", { autoAlpha: 0, y: -10, duration: 0.4, stagger: 0.1 }, "+=3.2")
    .to(".arte__grafico", { autoAlpha: 0, duration: 0.5 }, "<")
    .set(".selo", { y: 0 });
}

/* Quatro cenas no mesmo palco, como um vídeo que avança com a rolagem */
function cenaVirada() {
  const cenas = $$(".cena");
  gsap.set(cenas, { autoAlpha: 0 });

  const t1 = new SplitText(".cena--1 .cena__titulo", { type: "words" });
  const t3 = new SplitText(".cena--3 .cena__titulo", { type: "words" });

  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 1 },
    scrollTrigger: { trigger: ".virada", start: "top top", end: "+=420%", pin: true, scrub: 0.8 },
  });

  // Cena 1: o armário de planilhas
  tl.set(".cena--1", { autoAlpha: 1 })
    .from(".cena--1 .traco", { drawSVG: "0%", stagger: 0.12, duration: 1.4 })
    .from(t1.words, { y: 50, autoAlpha: 0, stagger: 0.1 }, "-=1")
    .to({}, { duration: 0.8 })
    .to(".cena--1", { autoAlpha: 0, y: -60, duration: 0.8, ease: "power2.in" });

  // Cena 2: a lista do que dá errado
  tl.set(".cena--2", { autoAlpha: 1 })
    .from(".cena--2 .cena__sobre", { autoAlpha: 0, letterSpacing: "0.8em", duration: 0.8 })
    .from(".cena--2 .item", { y: 70, autoAlpha: 0, filter: "blur(8px)", stagger: 0.45 }, "-=0.4")
    .to(".cena--2 .riscado", { "--risco": 1, duration: 0.6, ease: "power2.inOut" }, "-=0.8")
    .from(".cena--2 .item--forte", { scale: 0.9, duration: 0.6 }, "<")
    .to({}, { duration: 0.8 })
    .to(".cena--2", { autoAlpha: 0, y: -60, duration: 0.8, ease: "power2.in" });

  // Cena 3: o anel que se fecha e a pergunta
  tl.set(".cena--3", { autoAlpha: 1 })
    .from(".anel-cena", { scale: 0.6, autoAlpha: 0, duration: 0.8 })
    .from(".anel-cena__ambar", { drawSVG: "0%", duration: 1.4, ease: "power2.inOut" }, "-=0.4")
    .from(".anel-cena__azul", { drawSVG: "0%", duration: 1.2, ease: "power2.inOut" }, "-=1.1")
    .from(".anel-cena__check", { drawSVG: "0%", duration: 0.7 }, "-=0.2")
    .from(t3.words, { y: 50, autoAlpha: 0, stagger: 0.1 }, "-=1.6")
    .to({}, { duration: 0.8 })
    .to(".cena--3", { autoAlpha: 0, y: -60, duration: 0.8, ease: "power2.in" });

  // Cena 4: os três cartões entram em sequência
  tl.set(".cena--4", { autoAlpha: 1 })
    .from(".cena--4 .cena__sobre", { autoAlpha: 0, y: 20, duration: 0.6 })
    .from(".pilar", { y: 140, rotation: (i) => [-6, 3, 7][i], autoAlpha: 0, stagger: 0.35, duration: 1.1, ease: "back.out(1.4)" })
    .from(".pilar__icone > *", { drawSVG: "0%", stagger: 0.05, duration: 0.8 }, "-=0.8")
    .to({}, { duration: 1 });
}

/* Contadores que sobem quando aparecem */
function numeros() {
  $$(".numero").forEach((bloco, i) => {
    const el = $(".numero__valor", bloco);
    const alvo = Number(el.dataset.ate);
    const v = { n: 0 };
    gsap.from(bloco, {
      y: 50, autoAlpha: 0, duration: 0.9, delay: i * 0.08, ease: "power3.out",
      scrollTrigger: { trigger: ".numeros", start: "top 75%" },
    });
    gsap.to(v, {
      n: alvo, duration: alvo > 100 ? 2.2 : 1.4, delay: i * 0.08, ease: "power2.out",
      scrollTrigger: { trigger: ".numeros", start: "top 75%" },
      onUpdate: () => {
        el.textContent = (el.dataset.mais ?? "") + formato.format(Math.round(v.n)) + (el.dataset.fim ?? "");
      },
    });
  });
}

/* Projetos: trilho horizontal fixo no computador, pilha no celular */
function projetos() {
  const trilho = $(".trilho");
  const cards = $$(".projeto");
  const titulo = new SplitText(".projetos .titulo-secao", { type: "words" });
  gsap.from(titulo.words, {
    y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.8, ease: "power3.out",
    scrollTrigger: { trigger: ".projetos__cabeca", start: "top 80%" },
  });

  const barrasMini = () =>
    gsap.fromTo(".mp-barras rect", { scaleY: 0, transformOrigin: "50% 100%" },
      { scaleY: 1, duration: 0.9, stagger: 0.05, ease: "back.out(1.5)" });
  let jaMostrou = false;
  const mostrarMini = () => {
    if (jaMostrou) return;
    jaMostrou = true;
    barrasMini();
    gsap.from(".mp-meta", { drawSVG: "0%", duration: 1.2, delay: 0.3 });
    gsap.from(".mp-faixa", { autoAlpha: 0, duration: 1, delay: 0.7 });
  };
  gsap.set(".mp-barras rect", { scaleY: 0, transformOrigin: "50% 100%" });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const distancia = () => trilho.scrollWidth - innerWidth;
    const mover = gsap.to(trilho, {
      x: () => -distancia(), ease: "none",
      scrollTrigger: {
        trigger: ".projetos", start: "top top", end: () => "+=" + distancia(),
        pin: true, scrub: 0.8, invalidateOnRefresh: true, onEnter: mostrarMini,
      },
    });
    cards.forEach((card) => {
      const img = card.querySelector("img");
      if (img) {
        gsap.fromTo(img, { yPercent: 0 }, {
          yPercent: -14, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: mover, start: "left right", end: "right left", scrub: true },
        });
      }
      gsap.from(card.querySelector(".projeto__midia"), {
        clipPath: "inset(0 100% 0 0 round 18px)", ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: mover, start: "left 95%", end: "left 45%", scrub: true },
      });
      gsap.from(card.querySelectorAll(".projeto__texto > *"), {
        x: 60, autoAlpha: 0, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: mover, start: "left 85%", end: "left 35%", scrub: true },
      });
    });
    gsap.from(cards[0], {
      y: 80, autoAlpha: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: ".projetos", start: "top 70%" },
    });
  });
  mm.add("(max-width: 900px)", () => {
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 80, autoAlpha: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 85%", onEnter: i === 0 ? mostrarMini : undefined },
      });
    });
  });

  // Inclinação leve dos cartões seguindo o mouse
  cards.forEach((card) => {
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(card, { transformPerspective: 1400 });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 5);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 5);
    });
    card.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });
}

/* Método: a linha se desenha e liga os quatro passos */
function metodo() {
  const titulo = new SplitText(".metodo .titulo-secao", { type: "words" });
  gsap.from(titulo.words, {
    y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.8, ease: "power3.out",
    scrollTrigger: { trigger: ".metodo", start: "top 75%" },
  });
  gsap.from(".metodo__linha path", {
    drawSVG: "0%", ease: "none",
    scrollTrigger: { trigger: ".metodo__trilha", start: "top 80%", end: "bottom 60%", scrub: true },
  });
  gsap.from(".passo", {
    y: 80, autoAlpha: 0, stagger: 0.15, duration: 0.9, ease: "back.out(1.4)",
    scrollTrigger: { trigger: ".metodo__trilha", start: "top 75%" },
  });
  gsap.from(".passo__n", {
    scale: 0, stagger: 0.15, duration: 0.6, delay: 0.3, ease: "back.out(3)",
    scrollTrigger: { trigger: ".metodo__trilha", start: "top 75%" },
  });
}

/* Faixas corridas que aceleram com a velocidade da rolagem */
function faixas() {
  const loops = $$(".faixa__trilho").map((t, i) =>
    gsap.fromTo(t, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 28, ease: "none", repeat: -1 }),
  );
  ScrollTrigger.create({
    trigger: ".faixas", start: "top bottom", end: "bottom top",
    onUpdate: (st) => {
      const v = Math.min(Math.abs(st.getVelocity()) / 300, 6);
      loops.forEach((l) => {
        gsap.to(l, { timeScale: 1 + v, duration: 0.2, overwrite: true });
        gsap.to(l, { timeScale: 1, duration: 1.2, delay: 0.2 });
      });
    },
  });
}

/* Contato: a marca se revela como no fim de um vídeo */
function contato() {
  const nome = new SplitText(".contato__nome", { type: "chars", mask: "chars" });
  const tl = gsap.timeline({ scrollTrigger: { trigger: ".contato", start: "top 55%" } });
  tl.from(".contato .marca-anel", { drawSVG: "0%", duration: 1.1, ease: "power2.inOut" })
    .from(".contato .marca-centro", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, "-=0.3")
    .from(nome.chars, { yPercent: 110, stagger: 0.04, duration: 0.8, ease: "expo.out" }, "-=0.6")
    .from(".contato__frase", { autoAlpha: 0, y: 20, duration: 0.6 }, "-=0.3")
    .from(".pilula", { scale: 0.4, autoAlpha: 0, duration: 0.7, ease: "back.out(2.2)" }, "-=0.2")
    .from(".contato__acoes .botao", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, "-=0.3");
}

/* Cursor que cresce em cima dos projetos e botões que puxam o mouse */
function cursorEImas() {
  if (!matchMedia("(hover: hover)").matches) return;
  const cursor = $(".cursor");
  const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); });
  $$("[data-cursor]").forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("grande"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("grande"));
  });
  $$("a, button").forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("link"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("link"));
  });

  $$(".magnetico").forEach((el) => {
    const mx = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const my = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - (r.left + r.width / 2)) * 0.35);
      my((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener("pointerleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
    });
  });
}
