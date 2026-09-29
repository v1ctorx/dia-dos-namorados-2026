function yesClick() {
  document.getElementById("bear").src =
    "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";

  const title = document.getElementById("title");

  title.innerHTML = "Eu te amo muito, meu amor ❤️";
  title.classList.add("love-message");

  document.getElementById("buttons").style.display = "none";

  const wrap = document.createElement("div");
  wrap.className = "orbit-wrap";

  [
    { emoji: "💕", start: "0deg", dur: "3.0s" },
    { emoji: "✨", start: "120deg", dur: "3.8s" },
    { emoji: "🌸", start: "240deg", dur: "4.6s" }
  ].forEach(o => {
    const s = document.createElement("span");

    s.className = "orbit-heart";
    s.textContent = o.emoji;

    s.style.setProperty("--start", o.start);
    s.style.animationDuration = o.dur;

    wrap.appendChild(s);
  });

  document.body.appendChild(wrap);

  createConfetti();
  launchLoveWords();

  setTimeout(openLetter, 5000);
}

const letterParagraphs = [
  "Há momentos na vida que chegam sem avisar e nos transformam completamente. Você foi um desses momentos. Desde o instante em que nossos olhares se encontraram, algo dentro de mim mudou — como se o mundo tivesse ganhado cores que eu nunca tinha visto antes, como se o ar tivesse ficado mais suave de respirar.",

  "Você tem esse jeito único de existir que me fascina todos os dias. O seu sorriso — esse que aparece nos cantos dos seus lábios antes mesmo de você perceber — é a coisa mais bonita que já vi. E a sua gargalhada, essa então, faz o mundo inteiro parar por um segundo.",

  "Penso em você nas manhãs quando o sol ainda está acordando. Penso em você à tarde quando aquela música toca no rádio. Penso em você à noite, quando o silêncio cai e tudo fica quieto. Você se tornou um pensamento constante, uma presença que não precisa estar perto para ser sentida.",

  "Não consigo explicar com palavras o quanto você significa para mim. Mas sei que, ao seu lado, me sinto em casa. Não aquele lar de quatro paredes — mas aquele lar que fica dentro do peito, quentinho, seguro, perfeito. Você é esse lar para mim.",

  "Hoje, neste dia especial, quero que você saiba: sou o(a) mais feliz do mundo por te ter. Que cada dia ao seu lado seja mais bonito que o anterior, que cada abraço seja mais gostoso que o último, e que cada 'eu te amo' dito entre a gente carregue o peso de todos os outros que já sentimos mas não encontramos palavras para expressar.",

  "Obrigado(a) por existir. Obrigado(a) por sorrir. Obrigado(a) por ser exatamente quem você é — sem mudança nenhuma. Você é a minha pessoa favorita neste mundo. 🌹"
];

function openLetter() {
  document
    .getElementById("letter-overlay")
    .classList.add("show");

  typeParagraphs(0);
}

function typeParagraphs(index) {
  if (index >= letterParagraphs.length) {
    document.getElementById("letter-extras").style.display = "block";
    return;
  }

  const body = document.getElementById("letter-body");

  if (index > 0) {
    const div = document.createElement("div");

    div.className = "floral-divider";

    div.innerHTML =
      index % 2 === 0
        ? "🌸"
        : "✦ &nbsp; ❤ &nbsp; ✦";

    body.appendChild(div);
  }

  const p = document.createElement("p");

  p.className = "typewriter";

  body.appendChild(p);

  const text = letterParagraphs[index];

  let i = 0;

  const interval = setInterval(() => {
    p.textContent += text[i];

    i++;

    document.querySelector(".letter-paper").scrollTop = 99999;

    if (i >= text.length) {
      clearInterval(interval);

      p.classList.add("done");

      setTimeout(() => {
        typeParagraphs(index + 1);
      }, 350);
    }
  }, 14);
}

function closeLetter() {
  const overlay = document.getElementById("letter-overlay");

  overlay.style.transition = "opacity 0.4s ease";
  overlay.style.opacity = "0";

  setTimeout(() => {
    overlay.classList.remove("show");
    overlay.style.opacity = "";
  }, 400);
}

function handleOverlayClick(e) {
  if (
    e.target === document.getElementById("letter-overlay") ||
    e.target.classList.contains("letter-backdrop")
  ) {
    closeLetter();
  }
}

function createConfetti() {
  const colors = [
    "#ff4f8b",
    "#ff1493",
    "#ffcc00",
    "#ff6b6b",
    "#8e44ad",
    "#00c2ff",
    "#2ecc71"
  ];

  const shapes = [
    "square",
    "rect",
    "dot"
  ];

  for (let i = 0; i < 180; i++) {
    setTimeout(() => {
      const c = document.createElement("div");

      c.className = "confetti";

      const shape =
        shapes[Math.floor(Math.random() * shapes.length)];

      const size = Math.random() * 8 + 6;

      c.style.cssText = `
        left:${Math.random() * 100}vw;
        width:${size}px;
        height:${shape === "rect" ? size * 2.2 : size}px;
        border-radius:${shape === "dot" ? "50%" : "3px"};
        background:${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration:${2 + Math.random() * 2.5}s;
        animation-delay:${Math.random() * 0.6}s
      `;

      document.body.appendChild(c);

      setTimeout(() => {
        c.remove();
      }, 5500);

    }, Math.random() * 500);
  }
}

function launchLoveWords() {
  const words = [
    "te amo ❤️",
    "amor",
    "sempre",
    "feliz",
    "você",
    "juntos",
    "lindo(a)",
    "meu tudo",
    "para sempre",
    "meu lar"
  ];

  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const w = document.createElement("div");

      w.className = "love-word";

      w.textContent =
        words[Math.floor(Math.random() * words.length)];

      w.style.cssText = `
        left:${8 + Math.random() * 82}vw;
        bottom:${5 + Math.random() * 45}vh;
        font-size:${14 + Math.random() * 16}px
      `;

      document.body.appendChild(w);

      setTimeout(() => {
        w.remove();
      }, 3200);

    }, i * 220);
  }
}

function moveButton() {
  const btn = document.getElementById("no");

  btn.style.transform = `
    translate(
      ${Math.random() * 300 - 150}px,
      ${Math.random() * 200 - 100}px
    )
  `;
}


/* =========================================================
   ATIVIDADES DO CASAL: Quiz + Vales de amor
   Fluxo: SIM -> confetes -> Quiz -> Vales -> Carta
   ========================================================= */

/* ---------- EDITE AQUI: perguntas do quiz ----------
   "correct" = posição da resposta certa (0 = primeira, 1 = segunda...) */
const QUIZ = [
  {
    q: "Onde foi o nosso primeiro encontro?",
    options: ["No cinema", "Na praia", "Em um café", "Na casa de amigos"],
    correct: 2
  },
  {
    q: "Qual é a minha comida favorita?",
    options: ["Pizza", "Lasanha", "Hambúrguer", "Sushi"],
    correct: 0
  },
  {
    q: "O que eu mais gosto de fazer com você?",
    options: ["Ver filmes", "Viajar", "Cozinhar juntos", "Passear sem rumo"],
    correct: 0
  },
  {
    q: "Qual música me lembra você?",
    options: ["Música 1", "Música 2", "Música 3", "Música 4"],
    correct: 1
  },
  {
    q: "Qual é o meu maior sonho para nós dois?",
    options: ["Morar juntos", "Viajar o mundo", "Ter um pet", "Tudo isso!"],
    correct: 3
  }
];

/* ---------- EDITE AQUI: vales de amor ---------- */
const VALES = [
  { emoji: "🍽️", titulo: "Jantar a dois",      texto: "Vale um jantar romântico, por minha conta." },
  { emoji: "🎬", titulo: "Noite de filme",     texto: "Vale você escolher o filme, sem reclamação." },
  { emoji: "🤗", titulo: "Abraço demorado",    texto: "Vale um abraço de 10 minutos, sem soltar." },
  { emoji: "💆", titulo: "Massagem",           texto: "Vale uma massagem relaxante depois de um dia longo." },
  { emoji: "🍫", titulo: "Doce surpresa",      texto: "Vale o seu doce favorito, quando você quiser." },
  { emoji: "💋", titulo: "Beijo à escolha",    texto: "Vale um beijo a qualquer hora, do jeito que você pedir." }
];

(function () {
  /* ---------- Estilos (injetados pelo JS) ---------- */
  const css = `
  .act-overlay{display:none;position:fixed;inset:0;z-index:500;justify-content:center;align-items:center;padding:20px}
  .act-overlay.show{display:flex}
  .act-backdrop{position:absolute;inset:0;background:rgba(40,5,20,.60);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);animation:actFade .5s ease forwards}
  @keyframes actFade{from{opacity:0}to{opacity:1}}
  .act-card{position:relative;z-index:1;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;background:#FDFAF3;border-radius:6px 6px 14px 14px;padding:36px 30px 30px;text-align:center;box-shadow:0 2px 0 #C8A84B,0 12px 70px rgba(50,10,25,.4);animation:actDrop .6s cubic-bezier(.34,1.56,.64,1) forwards}
  @keyframes actDrop{from{opacity:0;transform:translateY(-60px) scale(.9)}to{opacity:1;transform:none}}
  .act-tag{font-family:'Cormorant Garamond',Georgia,serif;font-size:12px;letter-spacing:.25em;text-transform:uppercase;color:#B8902A;margin-bottom:12px}
  .act-bar{height:5px;background:#f6dbe5;border-radius:10px;overflow:hidden;margin-bottom:22px}
  .act-bar span{display:block;height:100%;background:linear-gradient(90deg,#ff6fa3,#d4245a);border-radius:10px;transition:width .4s}
  .act-title{font-family:'Great Vibes',cursive;font-weight:400;font-size:34px;line-height:1.25;color:#c02055;margin:0 0 20px}
  .act-sub{font-family:'Cormorant Garamond',Georgia,serif;font-size:17px;font-style:italic;color:#7a5a3a;margin:-8px 0 18px}
  .act-options{display:flex;flex-direction:column;gap:10px}
  .act-opt{height:auto;min-height:46px;padding:10px 18px;justify-content:center;border-radius:14px;border:2px solid #f3c6d6;background:#fff;color:#3E1825;font-family:'Cormorant Garamond',Georgia,serif;font-size:18px;font-weight:600;text-align:center}
  .act-opt:hover{border-color:#ff4f8b;background:#fff0f5;transform:translateY(-1px)}
  .act-opt:disabled{cursor:default;transform:none}
  .act-opt.ok{background:#e6f6ec;border-color:#4caf7a;color:#256b45}
  .act-opt.no{background:#fdeaea;border-color:#e57373;color:#a33;animation:actShake .4s}
  @keyframes actShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .act-score{font-size:60px;margin:6px 0 4px}
  .act-btn{margin:20px auto 0;padding:0 34px;height:48px;background:linear-gradient(135deg,#ff6fa3,#d4245a);color:#fff;box-shadow:0 6px 24px rgba(212,36,90,.42);font-size:15px}
  .act-btn:hover{transform:translateY(-3px)}
  .act-btn:disabled{background:#e9cdd8;box-shadow:none;cursor:not-allowed;transform:none}
  .vales{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .vale{perspective:800px;height:150px;cursor:pointer;outline:none}
  .vale-in{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}
  .vale.on .vale-in{transform:rotateY(180deg)}
  .vale-f,.vale-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px}
  .vale-f{background:linear-gradient(135deg,#ff8fb8,#d4245a);color:#fff;font-size:34px;box-shadow:0 6px 18px rgba(212,36,90,.3)}
  .vale-f small{font-family:Arial,sans-serif;font-size:11px;font-weight:700;margin-top:6px;letter-spacing:.03em}
  .vale:hover .vale-f{filter:brightness(1.06)}
  .vale-b{background:#fff;border:2px dashed #e7b4c8;transform:rotateY(180deg);color:#3E1825}
  .vale-b .e{font-size:26px}
  .vale-b b{font-family:'Cormorant Garamond',Georgia,serif;font-size:17px;color:#c02055;margin:2px 0}
  .vale-b span{font-family:'Cormorant Garamond',Georgia,serif;font-size:14px;line-height:1.3}
  .vale-count{font-family:Arial,sans-serif;font-size:13px;color:#a8885a;margin-top:16px}
  @media(max-width:420px){.act-card{padding:30px 18px 24px}.act-title{font-size:29px}.vale{height:160px}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- Utilitários ---------- */
  function criarOverlay() {
    const o = document.createElement("div");
    o.className = "act-overlay show";
    o.innerHTML = '<div class="act-backdrop"></div><div class="act-card"></div>';
    document.body.appendChild(o);
    return { overlay: o, card: o.querySelector(".act-card") };
  }

  function fechar(overlay, depois) {
    overlay.style.transition = "opacity .4s ease";
    overlay.style.opacity = "0";
    setTimeout(() => {
      overlay.remove();
      depois();
    }, 400);
  }

  /* ---------- 1) Quiz ---------- */
  function iniciarQuiz(depois) {
    const { overlay, card } = criarOverlay();
    let i = 0;
    let pontos = 0;

    function mostrar() {
      if (i >= QUIZ.length) return resultado();
      const q = QUIZ[i];

      card.innerHTML =
        `<div class="act-tag">Quiz do amor &nbsp;•&nbsp; ${i + 1} de ${QUIZ.length}</div>` +
        `<div class="act-bar"><span style="width:${(i / QUIZ.length) * 100}%"></span></div>` +
        `<h2 class="act-title">${q.q}</h2>` +
        `<div class="act-options"></div>`;

      const caixa = card.querySelector(".act-options");
      q.options.forEach((texto, idx) => {
        const b = document.createElement("button");
        b.className = "act-opt";
        b.textContent = texto;
        b.onclick = () => escolher(idx);
        caixa.appendChild(b);
      });
    }

    function escolher(idx) {
      const botoes = card.querySelectorAll(".act-opt");
      const certa = QUIZ[i].correct;
      botoes.forEach(b => (b.disabled = true));
      botoes[certa].classList.add("ok");
      if (idx === certa) pontos++;
      else botoes[idx].classList.add("no");

      setTimeout(() => {
        i++;
        mostrar();
      }, 1300);
    }

    function resultado() {
      const total = QUIZ.length;
      let emoji, msg;
      if (pontos === total) {
        emoji = "💖";
        msg = "Você me conhece por completo. Acertou tudo!";
      } else if (pontos >= total / 2) {
        emoji = "😍";
        msg = "Quase perfeito! Você me conhece muito bem.";
      } else {
        emoji = "😏";
        msg = "Acho que precisamos de mais encontros para você me conhecer melhor.";
      }

      card.innerHTML =
        `<div class="act-tag">Resultado</div>` +
        `<div class="act-score">${emoji}</div>` +
        `<h2 class="act-title">${pontos} de ${total} acertos</h2>` +
        `<p class="act-sub">${msg}</p>` +
        `<button class="act-btn">Ver meus vales de amor 🎁</button>`;

      card.querySelector(".act-btn").onclick = () => fechar(overlay, depois);
    }

    mostrar();
  }

  /* ---------- 2) Vales de amor ---------- */
  function iniciarVales(depois) {
    const { overlay, card } = criarOverlay();
    let revelados = 0;

    card.innerHTML =
      `<div class="act-tag">Vales de amor</div>` +
      `<h2 class="act-title">Escolha seus presentes</h2>` +
      `<p class="act-sub">Toque nas cartinhas para revelar cada surpresa.</p>` +
      `<div class="vales"></div>` +
      `<div class="vale-count"></div>` +
      `<button class="act-btn" disabled>Ler minha carta 💌</button>`;

    const grade = card.querySelector(".vales");
    const contador = card.querySelector(".vale-count");
    const botao = card.querySelector(".act-btn");

    function atualizar() {
      contador.textContent = `${revelados} de ${VALES.length} revelados`;
      botao.disabled = revelados < VALES.length;
    }

    VALES.forEach(v => {
      const el = document.createElement("div");
      el.className = "vale";
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.innerHTML =
        `<div class="vale-in">` +
          `<div class="vale-f">💌<small>Toque para revelar</small></div>` +
          `<div class="vale-b"><div class="e">${v.emoji}</div><b>${v.titulo}</b><span>${v.texto}</span></div>` +
        `</div>`;

      function virar() {
        if (el.classList.contains("on")) return;
        el.classList.add("on");
        revelados++;
        atualizar();
      }

      el.onclick = virar;
      el.onkeydown = e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          virar();
        }
      };
      grade.appendChild(el);
    });

    botao.onclick = () => fechar(overlay, depois);
    atualizar();
  }

  /* ---------- Encaixa no fluxo: Quiz -> Vales -> Carta ---------- */
  const abrirCartaOriginal = window.openLetter;

  window.openLetter = function () {
    iniciarQuiz(() => iniciarVales(() => abrirCartaOriginal()));
  };
})();