"use strict";
// Site da Coxstaa Community: lê data.json (enviado pelo bot) e monta a página.
// Os dados do arquivo entram só com textContent: nada dele vira HTML.

(function () {
  // ---------- idioma ----------
  const TXT = {
    pt: {
      pular: "Pular para os campeonatos", nav1: "Campeonatos", nav2: "Campeões", nav3: "Como participar", nav4: "Dúvidas",
      discord: "Entrar no Discord", selo: "CAMPEONATOS · DE 1v1 A 6v6",
      h1: "Monte o time,<br>vença a chave,<br><span>leve o Pix.</span>",
      sub: "Campeonatos com chave sorteada, partidas no mesmo dia e prêmio pago no Pix. Acompanhe tudo por aqui. A inscrição é feita no nosso Discord.",
      ver: "Ver campeonatos", n1: "Campeonatos", n2: "Times inscritos", n3: "Modos", n3v: "1v1 a 6v6",
      t1: "Próximo campeonato", tvivo: "Acontecendo agora", t2: "Inscrições abertas", t3: "Em breve",
      t4: "Hall dos campeões", t5: "Como participar", t6: "Dúvidas",
      vazio: "<b>O primeiro nome ainda não foi escrito.</b><br>O campeão do próximo campeonato aparece aqui.",
      p1t: "Entre no Discord", p1d: "Aceite as regras do servidor. Lá ficam os avisos de cada campeonato novo.",
      p2t: "Inscreva seu time", p2d: "Clique em <b>Inscrever</b>, escolha sua dupla ou time e, se for pago, mande o comprovante do Pix.",
      p3t: "Faça o check-in", p3d: "30 minutos antes do início, clique em <b>Check-in</b>. Quem não fizer leva W.O.",
      p4t: "Jogue e mande o print", p4d: "Cada partida tem um tópico privado: combinem a sala, joguem e mandem o print do placar.",
      q1: "Como recebo o prêmio?", a1: "O prêmio é pago no Pix em até 48 horas depois da final, com o comprovante postado no Discord.",
      q2: "Preciso pagar alguma coisa?", a2: "Depende do campeonato: o valor da inscrição aparece em cada um. Tem campeonato grátis também. O Pix é feito só dentro do canal privado da sua inscrição no Discord. Nunca pagamos ou cobramos por fora.",
      q3: "E se o outro time mentir o resultado?", a3: "O resultado só vale com print, e o time adversário pode contestar. A Staff analisa e decide. Resultado falso dá desclassificação e banimento dos próximos campeonatos.",
      q4: "Não tenho dupla. E agora?", a4: "Procure uma no canal #procuro-dupla do Discord.",
      q5: "Sou menor de idade, posso jogar?", a5: "Pode, com autorização do responsável. Se o campeonato for pago, o Pix deve sair da conta dele.",
      cta1: "Seu time está pronto?", cta2: "Os campeonatos são anunciados primeiro no Discord.", cta3: "Entrar no Discord da Coxstaa",
      fuso: "Horários de Brasília",
      legal: "© 2026 Coxstaa Community. Todos os direitos reservados.<br>Campeonatos de just volleyball. A Coxstaa Community não tem relação oficial com os criadores do jogo.",
      // dinâmicos
      st_agendado: "Em breve", st_inscricoes: "Inscrições abertas", st_fechado: "Inscrições encerradas",
      st_andamento: "Ao vivo", st_finalizado: "Finalizado",
      al_abre: "Inscrições abrem em", al_fecha: "Inscrições fecham em", al_ini: "Primeira partida em",
      b_insc: "Inscrever meu time no Discord", b_aviso: "Entrar no Discord para ser avisado", b_acomp: "Acompanhar no Discord",
      premio: "Prêmio", inscricao: "Inscrição", formato: "Formato", inscricoes: "Inscrições", primeira: "Primeira partida",
      abrem: "Inscrições abrem", ate: "Inscrições até", inicio: "Início", jogado: "Jogado em",
      fmt_mm: "Mata-mata", ate_sep: " até ", de: " de ", times: " times", livres: " vaga(s) livre(s)",
      gratis: "Grátis", por: " por ", porjog: " por jogador", dupla: "dupla", trio: "trio", time: "time",
      dias: "dias", horas: "horas", min: "min", seg: "seg", agora: "agora",
      confirmados: "Times confirmados", ao_vivo: "Chave ao vivo", ver_chave: "Ver chave completa",
      definir: "a definir", campeao: "CAMPEÃO",
      e_aguardando: "em jogo / aguardando", e_confirmando: "confirmando resultado", e_contestado: "contestado · Staff analisando",
      vazio_vivo: "Nenhum campeonato com inscrição agora. Veja o que está rolando abaixo!",
      vazio_nada: "Nenhum campeonato marcado no momento. Entre no Discord para ser avisado do próximo!",
      erro: "Não deu para carregar os campeonatos agora. Tente de novo em instantes.", carregando: "Carregando campeonatos…",
      atualizado: "atualizado ", seu_hor: "no seu horário: ", as: " às ",
      dias_sem: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"], botao: "EN",
    },
    en: {
      pular: "Skip to tournaments", nav1: "Tournaments", nav2: "Champions", nav3: "How to join", nav4: "FAQ",
      discord: "Join the Discord", selo: "TOURNAMENTS · 1v1 TO 6v6",
      h1: "Build your team,<br>win the bracket,<br><span>take the prize.</span>",
      sub: "Tournaments with a random bracket, all matches on the same day and a cash prize. Follow everything here. Sign-ups happen in our Discord. Players from anywhere are welcome on our Brazilian servers.",
      ver: "See tournaments", n1: "Tournaments", n2: "Teams signed up", n3: "Modes", n3v: "1v1 to 6v6",
      t1: "Next tournament", tvivo: "Happening now", t2: "Sign-ups open", t3: "Coming soon",
      t4: "Hall of champions", t5: "How to join", t6: "FAQ",
      vazio: "<b>The first name hasn't been written yet.</b><br>The champion of the next tournament shows up here.",
      p1t: "Join the Discord", p1d: "Accept the server rules and pick the <b>🌎 English</b> role. Every new tournament is announced there.",
      p2t: "Sign up your team", p2d: "Click <b>Sign up</b>, pick your teammates and, if there's an entry fee, pay in US$ with PayPal and send the receipt.",
      p3t: "Check in", p3d: "30 minutes before the start, click <b>Check-in</b>. No check-in = no-show loss.",
      p4t: "Play and send the screenshot", p4d: "Each match has a private thread: share the lobby code, play and post a screenshot of the score.",
      q1: "How do I get the prize?", a1: "Players outside Brazil get the prize in <b>US dollars via PayPal</b>, within 48 hours after the final. Players in Brazil get it via Pix.",
      q2: "Do I have to pay?", a2: "It depends on the tournament: the entry fee is shown on each one, and some are free. Players outside Brazil pay in <b>US dollars via PayPal</b>, only through the link in your private sign-up channel on Discord.",
      q3: "What if the other team lies about the result?", a3: "A result only counts with a screenshot, and the other team can dispute it. Staff reviews and decides. Fake results mean disqualification and a ban from future tournaments.",
      q4: "I don't have a team. What now?", a4: "Look for one in the #find-a-team channel on Discord.",
      q5: "Which server do we play on?", a5: "All matches are played on Brazilian servers. Your ping depends on where you live, so check it before signing up.",
      cta1: "Is your team ready?", cta2: "Tournaments are announced on Discord first.", cta3: "Join the Coxstaa Discord",
      fuso: "Times shown in your timezone",
      legal: "© 2026 Coxstaa Community. All rights reserved.<br>Just volleyball tournaments. Coxstaa Community is not affiliated with the game's creators.",
      st_agendado: "Coming soon", st_inscricoes: "Sign-ups open", st_fechado: "Sign-ups closed",
      st_andamento: "Live", st_finalizado: "Finished",
      al_abre: "Sign-ups open in", al_fecha: "Sign-ups close in", al_ini: "First match in",
      b_insc: "Sign up on Discord", b_aviso: "Join the Discord to get notified", b_acomp: "Follow on Discord",
      premio: "Prize", inscricao: "Entry", formato: "Format", inscricoes: "Sign-ups", primeira: "First match",
      abrem: "Sign-ups open", ate: "Sign-ups until", inicio: "Start", jogado: "Played on",
      fmt_mm: "Single elimination", ate_sep: " to ", de: " of ", times: " teams", livres: " spot(s) left",
      gratis: "Free", por: " per ", porjog: " per player", dupla: "duo", trio: "trio", time: "team",
      dias: "days", horas: "hours", min: "min", seg: "sec", agora: "now",
      confirmados: "Confirmed teams", ao_vivo: "Live bracket", ver_chave: "See full bracket",
      definir: "TBD", campeao: "CHAMPION",
      e_aguardando: "playing / waiting", e_confirmando: "confirming result", e_contestado: "disputed · Staff reviewing",
      vazio_vivo: "No tournament open for sign-ups right now. See what's happening below!",
      vazio_nada: "No tournament scheduled right now. Join the Discord to hear about the next one!",
      erro: "Couldn't load the tournaments right now. Try again in a moment.", carregando: "Loading tournaments…",
      atualizado: "updated ", seu_hor: "", as: ", ",
      dias_sem: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], botao: "PT",
    },
  };
  let lang = "pt";
  try {
    const salvo = localStorage.getItem("cx-idioma");
    lang = salvo === "en" || salvo === "pt" ? salvo
      : (String(navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  } catch (e) {
    lang = String(navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
  }
  function T(k) { return TXT[lang][k]; }

  function aplicarTextos() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    // textos fixos do próprio site (constantes acima, nunca dados de fora)
    document.querySelectorAll("[data-i18n]").forEach(function (e) {
      const v = TXT[lang][e.dataset.i18n];
      if (v !== undefined) e.innerHTML = v;
    });
    document.getElementById("idioma").textContent = T("botao");
  }

  // ---------- utilidades ----------
  let dados = null;

  function el(tag, cls, texto) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto !== undefined && texto !== null) e.textContent = String(texto);
    return e;
  }

  function linkSeguro(url) {
    try {
      const u = new URL(url);
      if (u.protocol !== "https:") return null;
      if (u.hostname === "discord.com" || u.hostname === "discord.gg") return u.href;
    } catch (e) { /* inválido */ }
    return null;
  }

  function data(iso) {
    if (!iso) return null;
    const d = new Date(iso);
    return isNaN(d) ? null : d;
  }

  const p2 = function (n) { return String(n).padStart(2, "0"); };

  // Português: horário de Brasília. Inglês: horário de quem está vendo.
  function fmt(iso) {
    const d = data(iso);
    if (!d) return "—";
    if (lang === "pt") {
      const br = new Date(d.getTime() - 3 * 3600 * 1000);
      return T("dias_sem")[br.getUTCDay()] + " " + p2(br.getUTCDate()) + "/" + p2(br.getUTCMonth() + 1) +
        T("as") + p2(br.getUTCHours()) + ":" + p2(br.getUTCMinutes());
    }
    return T("dias_sem")[d.getDay()] + " " + d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) +
      T("as") + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  // Em português, mostra também o horário local se a pessoa não estiver no fuso de Brasília
  function fusoDiferente(iso) {
    const d = data(iso);
    return d && lang === "pt" && d.getTimezoneOffset() !== 180;
  }

  function partes(iso) {
    const d = data(iso);
    let s = d ? Math.max(0, Math.floor((d - Date.now()) / 1000)) : 0;
    const dias = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    return { dias: dias, h: h, m: Math.floor(s / 60), s: s % 60 };
  }

  function falta(iso) {
    const t = partes(iso);
    if (t.dias + t.h + t.m + t.s === 0) return T("agora");
    if (t.dias > 0) return t.dias + "d " + t.h + "h";
    if (t.h > 0) return t.h + "h " + t.m + "min";
    return t.m + "min";
  }

  function reais(n) {
    return n.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: "BRL" });
  }

  function dolar(n) { return "US$ " + n.toFixed(2); }

  function premio(c) {
    if (lang === "en" && c.premio_usd) return c.premio_usd + " (PayPal)";
    return c.premio || "—";
  }

  function brl(c) {
    const n = Number(c.taxa) || 0;
    const tam = Number(c.tam) || 2;
    if (n <= 0) return T("gratis");
    if (lang === "en") {
      const d = Number(c.taxa_usd) || 0;
      if (!d) return "Paid via PayPal (US$)";
      const quem0 = { 2: "duo", 3: "trio" }[tam] || "team";
      return tam <= 1 ? dolar(d) + " per player · PayPal"
        : dolar(d) + " per " + quem0 + " · " + dolar(d / tam) + " per player · PayPal";
    }
    if (tam <= 1) return reais(n) + T("porjog");
    const quem = { 2: T("dupla"), 3: T("trio") }[tam] || T("time");
    return reais(n) + T("por") + quem + " · " + reais(n / tam) + T("porjog");
  }

  function info(lista, rotulo, valor, iso) {
    const d = el("div");
    const dd = el("dd", null, valor);
    if (iso && fusoDiferente(iso)) {
      const d0 = data(iso);
      dd.append(el("span", "local", T("seu_hor") + d0.toLocaleString([], {
        weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })));
    }
    d.append(el("dt", null, rotulo), dd);
    lista.append(d);
  }

  function botao(url, texto, cls) {
    const seguro = linkSeguro(url);
    if (!seguro) return null;
    const a = el("a", "btn " + cls, texto);
    a.href = seguro;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function pills(c) {
    const box = el("div", "pills");
    box.append(el("span", "pill modo", c.modo), el("span", "pill st-" + c.status, T("st_" + c.status) || c.status));
    return box;
  }

  function alvoDe(c) {
    if (c.status === "agendado") return [c.abre, T("al_abre")];
    if (c.status === "inscricoes") return [c.fecha, T("al_fecha")];
    if (c.status === "fechado") return [c.inicio, T("al_ini")];
    return [null, ""];
  }

  function botaoAcao(c, largo) {
    const extra = largo ? " btn-largo" : "";
    if (c.status === "inscricoes") {
      return botao(c.inscricao, T("b_insc"), "btn-insc" + extra) || botao(dados.convite, T("b_insc"), "btn-insc" + extra);
    }
    if (c.status === "agendado" || c.status === "fechado") return botao(dados.convite, T("b_aviso"), "btn-vidro" + extra);
    if (c.status === "andamento") return botao(dados.convite, T("b_acomp"), "btn-vidro" + extra);
    return null;
  }

  function formato(c) { return T("fmt_mm") + " · MD" + c.md + " · final MD" + c.md_final; }

  function barraVagas(c) {
    const frag = document.createDocumentFragment();
    const vagas = el("div", "vagas");
    const esq = el("span");
    esq.append(el("b", null, c.inscritos), document.createTextNode(T("de") + c.vagas + T("times")));
    vagas.append(esq, el("span", null, Math.max(0, c.vagas - c.inscritos) + T("livres")));
    const barra = el("div", "barra");
    const fill = el("span");
    fill.style.width = Math.min(100, c.vagas ? (100 * c.inscritos / c.vagas) : 0) + "%";
    barra.append(fill);
    frag.append(vagas, barra);
    return frag;
  }

  // ---------- destaque ----------
  function destaque(c) {
    const box = el("article", "destaque surge");
    box.dataset.modo = c.modo;
    const esq = el("div");
    esq.append(pills(c), el("h3", null, c.nome));
    esq.append(el("div", "rotulo", T("premio")), el("div", "premio-grande", premio(c)));
    const dl = el("dl", "infos");
    info(dl, T("inscricao"), brl(c));
    info(dl, T("formato"), formato(c));
    info(dl, T("inscricoes"), fmt(c.abre) + T("ate_sep") + fmt(c.fecha));
    info(dl, T("primeira"), fmt(c.inicio), c.inicio);
    dl.style.marginTop = "18px";
    esq.append(dl);

    const dir = el("div", "destaque-dir");
    const alvo = alvoDe(c);
    if (alvo[0]) {
      dir.append(el("p", "relogio-titulo", alvo[1]));
      const rel = el("div", "relogio");
      rel.dataset.alvo = alvo[0];
      [["dias", "dias"], ["h", "horas"], ["m", "min"], ["s", "seg"]].forEach(function (u) {
        const d = el("div");
        const b = el("b", null, "00");
        b.dataset.parte = u[0];
        d.append(b, el("span", null, T(u[1])));
        rel.append(d);
      });
      dir.append(rel);
    }
    if (["agendado", "inscricoes", "fechado"].indexOf(c.status) >= 0) dir.append(barraVagas(c));
    const b = botaoAcao(c, true);
    if (b) dir.append(b);
    box.append(esq, dir);
    return box;
  }

  function tique() {
    document.querySelectorAll(".relogio").forEach(function (r) {
      const t = partes(r.dataset.alvo);
      r.querySelectorAll("b").forEach(function (b) { b.textContent = p2(t[b.dataset.parte]); });
    });
    document.querySelectorAll(".contagem").forEach(function (p) {
      p.textContent = p.dataset.texto + " " + falta(p.dataset.alvo);
    });
  }

  // ---------- cartões ----------
  function cartao(c) {
    const card = el("article", "cartao surge");
    const cab = el("div", "cab");
    cab.append(pills(c));
    card.append(cab, el("h3", null, c.nome));
    const pr = el("p", "premio");
    pr.append(el("small", null, T("premio")), el("b", null, premio(c)));
    card.append(pr);

    const dl = el("dl", "infos");
    info(dl, T("inscricao"), brl(c));
    info(dl, T("formato"), "MD" + c.md + " · final MD" + c.md_final);
    if (c.status === "agendado") info(dl, T("abrem"), fmt(c.abre), c.abre);
    if (c.status === "inscricoes") info(dl, T("ate"), fmt(c.fecha), c.fecha);
    info(dl, c.status === "finalizado" ? T("jogado") : T("inicio"), fmt(c.inicio), c.status === "finalizado" ? null : c.inicio);
    card.append(dl);

    if (["agendado", "inscricoes", "fechado"].indexOf(c.status) >= 0) card.append(barraVagas(c));

    const alvo = alvoDe(c);
    if (alvo[0]) {
      const p = el("p", "contagem");
      p.dataset.alvo = alvo[0];
      p.dataset.texto = alvo[1];
      p.textContent = alvo[1] + " " + falta(alvo[0]);
      card.append(p);
    }
    if (c.campeao) card.append(blocoCampeao(c.campeao));
    const b = botaoAcao(c, false);
    if (b) card.append(b);

    if (c.times && c.times.length && c.status !== "finalizado") {
      const det = el("details", "mais");
      det.append(el("summary", null, T("confirmados") + " (" + c.times.length + ")"));
      const ul = el("ul", "times");
      c.times.forEach(function (t) { ul.append(el("li", null, t)); });
      det.append(ul);
      card.append(det);
    }
    if (c.chave && c.chave.length) {
      const det = el("details", "mais");
      if (c.status === "andamento") det.open = true;
      det.append(el("summary", null, c.status === "andamento" ? T("ao_vivo") : T("ver_chave")));
      det.append(chave(c.chave));
      card.append(det);
    }
    return card;
  }

  function blocoCampeao(nome) {
    const ch = el("div", "campeao");
    const txt = el("div");
    txt.append(el("small", null, T("campeao")), document.createTextNode(nome));
    ch.append(el("span", "coroa", "👑"), txt);
    return ch;
  }

  function chave(rodadas) {
    const box = el("div", "chave");
    rodadas.forEach(function (r, i) {
      const col = el("div", "rodada" + (i === rodadas.length - 1 && r.partidas.length === 1 ? " final" : ""));
      let nomeR = r.nome;
      if (lang === "en") {
        nomeR = ({ "Quartas de final": "Quarterfinals", "Oitavas de final": "Round of 16" })[r.nome] ||
          String(r.nome).replace(/^Rodada /, "Round ");
      }
      col.append(el("h4", null, nomeR + (r.horario && lang === "pt" ? " · " + r.horario : "")));
      r.partidas.forEach(function (p) {
        if (p.estado === "bye") return;
        const caixa = el("div", "partida");
        [p.a, p.b].forEach(function (nome) {
          const linha = el("div", "lado");
          if (!nome) linha.classList.add("vazio");
          else if (p.vencedor === nome) linha.classList.add("ganhou");
          else if (p.vencedor) linha.classList.add("perdeu");
          linha.append(el("span", "nome", nome || T("definir")));
          if (nome && p.vencedor === nome && p.placar) linha.append(el("span", "placar", p.placar));
          caixa.append(linha);
        });
        if (p.estado !== "fim" && T("e_" + p.estado)) {
          caixa.append(el("div", "estado " + p.estado, "#" + p.num + " · " + T("e_" + p.estado)));
        }
        col.append(caixa);
      });
      box.append(col);
    });
    return box;
  }

  function trofeu(c) {
    const card = el("article", "trofeu-card surge");
    card.append(el("div", "coroa", "👑"), el("h3", null, c.campeao));
    card.append(el("p", null, c.nome + " · " + c.modo + " · " + fmt(c.inicio).split(T("as"))[0]));
    card.append(el("p", "premio-mini", premio(c)));
    return card;
  }

  // ---------- montagem ----------
  function preencher(id, secId, lista) {
    const alvo = document.getElementById(id);
    alvo.replaceChildren();
    lista.forEach(function (c) { alvo.append(cartao(c)); });
    document.getElementById(secId).hidden = lista.length === 0;
  }

  function desenhar() {
    if (!dados) return;
    const cs = Array.isArray(dados.campeonatos) ? dados.campeonatos : [];
    const por = function (st) { return cs.filter(function (c) { return st.indexOf(c.status) >= 0; }); };
    const crescente = function (a, b) { return String(a.inicio).localeCompare(String(b.inicio)); };
    const abertos = por(["inscricoes"]).sort(crescente);
    const breve = por(["agendado", "fechado"]).sort(crescente);
    const vivos = por(["andamento"]);
    const fim = por(["finalizado"]).filter(function (c) { return c.campeao; });

    const top = abertos[0] || breve[0] || null;
    const caixa = document.getElementById("destaque");
    caixa.replaceChildren();
    if (top) caixa.append(destaque(top));
    preencher("lista-andamento", "sec-andamento", vivos);
    preencher("lista-abertos", "sec-abertos", abertos.filter(function (c) { return c !== top; }));
    preencher("lista-breve", "sec-breve", breve.filter(function (c) { return c !== top; }));

    const hall = document.getElementById("lista-fim");
    if (fim.length) {
      hall.replaceChildren();
      fim.slice(0, 9).forEach(function (c) { hall.append(trofeu(c)); });
    }
    const estado = document.getElementById("estado");
    estado.hidden = !!top;
    estado.textContent = vivos.length ? T("vazio_vivo") : T("vazio_nada");

    document.getElementById("n-camps").textContent = cs.length;
    document.getElementById("n-times").textContent =
      cs.reduce(function (s, c) { return s + (Number(c.inscritos) || 0); }, 0);
    const conv = linkSeguro(dados.convite);
    if (conv) document.querySelectorAll("[data-discord]").forEach(function (a) { a.href = conv; });
    document.getElementById("atualizado").textContent = data(dados.atualizado) ? T("atualizado") + fmt(dados.atualizado) : "";
    tique();
    observar();
  }

  // ---------- efeitos ----------
  let obs = null;
  function observar() {
    const itens = document.querySelectorAll(".surge:not(.visivel)");
    if (!("IntersectionObserver" in window)) {
      itens.forEach(function (i) { i.classList.add("visivel"); });
      return;
    }
    if (!obs) {
      obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -40px 0px" });
    }
    itens.forEach(function (i) { obs.observe(i); });
  }

  const topo = document.getElementById("topo");
  window.addEventListener("scroll", function () { topo.classList.toggle("rolou", window.scrollY > 10); }, { passive: true });

  document.getElementById("idioma").addEventListener("click", function () {
    lang = lang === "pt" ? "en" : "pt";
    try { localStorage.setItem("cx-idioma", lang); } catch (e) { /* sem armazenamento */ }
    aplicarTextos();
    desenhar();
  });

  async function carregar() {
    try {
      const r = await fetch("data.json?t=" + Date.now(), { cache: "no-store", credentials: "omit" });
      if (!r.ok) throw new Error(r.status);
      const novo = await r.json();
      if (!novo || typeof novo !== "object") throw new Error("formato");
      dados = novo;
      desenhar();
    } catch (e) {
      if (!dados) document.getElementById("estado").textContent = T("erro");
    }
  }

  aplicarTextos();
  document.getElementById("estado").textContent = T("carregando");
  carregar();
  setInterval(carregar, 60 * 1000);
  setInterval(tique, 1000);
})();
