"use strict";
// Site da Coxstaa Community: lê data.json (enviado pelo bot) e monta a página.
// Tudo é criado com textContent: nada do arquivo vira HTML.

(function () {
  const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const STATUS = {
    agendado: "Em breve", inscricoes: "Inscrições abertas", fechado: "Inscrições encerradas",
    andamento: "Ao vivo", finalizado: "Finalizado",
  };
  let dados = null;

  function el(tag, cls, texto) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto !== undefined && texto !== null) e.textContent = String(texto);
    return e;
  }

  // Só aceita links https do Discord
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

  // Sempre no horário de Brasília (UTC-3), em qualquer lugar
  function fmt(iso) {
    const d = data(iso);
    if (!d) return "—";
    const br = new Date(d.getTime() - 3 * 3600 * 1000);
    const p = function (n) { return String(n).padStart(2, "0"); };
    return DIAS[br.getUTCDay()] + " " + p(br.getUTCDate()) + "/" + p(br.getUTCMonth() + 1) +
      " às " + p(br.getUTCHours()) + ":" + p(br.getUTCMinutes());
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
    if (t.dias + t.h + t.m + t.s === 0) return "agora";
    if (t.dias > 0) return t.dias + "d " + t.h + "h";
    if (t.h > 0) return t.h + "h " + t.m + "min";
    return t.m + "min";
  }

  function reais(n) {
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function brl(c) {
    const n = Number(c.taxa) || 0;
    const tam = Number(c.tam) || 2;
    if (n <= 0) return "Grátis";
    if (tam <= 1) return reais(n) + " por jogador";
    const quem = { 2: "dupla", 3: "trio" }[tam] || "time";
    return reais(n) + " por " + quem + " · " + reais(n / tam) + " por jogador";
  }

  function info(lista, rotulo, valor) {
    const d = el("div");
    d.append(el("dt", null, rotulo), el("dd", null, valor));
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
    box.append(el("span", "pill modo", c.modo), el("span", "pill st-" + c.status, STATUS[c.status] || c.status));
    return box;
  }

  function alvoDe(c) {
    if (c.status === "agendado") return [c.abre, "Inscrições abrem em"];
    if (c.status === "inscricoes") return [c.fecha, "Inscrições fecham em"];
    if (c.status === "fechado") return [c.inicio, "Primeira partida em"];
    return [null, ""];
  }

  function botaoAcao(c, largo) {
    const extra = largo ? " btn-largo" : "";
    if (c.status === "inscricoes") {
      return botao(c.inscricao, "Inscrever meu time no Discord", "btn-insc" + extra) ||
             botao(dados.convite, "Inscrever meu time no Discord", "btn-insc" + extra);
    }
    if (c.status === "agendado" || c.status === "fechado") {
      return botao(dados.convite, "Entrar no Discord para ser avisado", "btn-vidro" + extra);
    }
    if (c.status === "andamento") {
      return botao(dados.convite, "Acompanhar no Discord", "btn-vidro" + extra);
    }
    return null;
  }

  function barraVagas(c) {
    const frag = document.createDocumentFragment();
    const vagas = el("div", "vagas");
    const esq = el("span");
    esq.append(el("b", null, c.inscritos), document.createTextNode(" de " + c.vagas + " times"));
    vagas.append(esq, el("span", null, Math.max(0, c.vagas - c.inscritos) + " vaga(s) livre(s)"));
    const barra = el("div", "barra");
    const fill = el("span");
    fill.style.width = Math.min(100, c.vagas ? (100 * c.inscritos / c.vagas) : 0) + "%";
    barra.append(fill);
    frag.append(vagas, barra);
    return frag;
  }

  // ---------- destaque com relógio ----------
  function destaque(c) {
    const box = el("article", "destaque surge");
    box.dataset.modo = c.modo;
    const esq = el("div");
    esq.append(pills(c), el("h3", null, c.nome));
    esq.append(el("div", "rotulo", "Prêmio"), el("div", "premio-grande", c.premio || "—"));
    const dl = el("dl", "infos");
    info(dl, "Inscrição", brl(c));
    info(dl, "Formato", "Mata-mata · MD" + c.md + " · final MD" + c.md_final);
    info(dl, "Inscrições", fmt(c.abre) + " até " + fmt(c.fecha));
    info(dl, "Primeira partida", fmt(c.inicio));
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
        d.append(b, el("span", null, u[1]));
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
      r.querySelectorAll("b").forEach(function (b) {
        b.textContent = String(t[b.dataset.parte]).padStart(2, "0");
      });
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
    pr.append(el("small", null, "Prêmio"), el("b", null, c.premio || "—"));
    card.append(pr);

    const dl = el("dl", "infos");
    info(dl, "Inscrição", brl(c));
    info(dl, "Formato", "MD" + c.md + " · final MD" + c.md_final);
    if (c.status === "agendado") info(dl, "Inscrições abrem", fmt(c.abre));
    if (c.status === "inscricoes") info(dl, "Inscrições até", fmt(c.fecha));
    info(dl, c.status === "finalizado" ? "Jogado em" : "Início", fmt(c.inicio));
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
      det.append(el("summary", null, "Times confirmados (" + c.times.length + ")"));
      const ul = el("ul", "times");
      c.times.forEach(function (t) { ul.append(el("li", null, t)); });
      det.append(ul);
      card.append(det);
    }

    if (c.chave && c.chave.length) {
      const det = el("details", "mais");
      if (c.status === "andamento") det.open = true;
      det.append(el("summary", null, c.status === "andamento" ? "Chave ao vivo" : "Ver chave completa"));
      det.append(chave(c.chave));
      card.append(det);
    }
    return card;
  }

  function blocoCampeao(nome) {
    const ch = el("div", "campeao");
    const txt = el("div");
    txt.append(el("small", null, "CAMPEÃO"), document.createTextNode(nome));
    ch.append(el("span", "coroa", "👑"), txt);
    return ch;
  }

  function chave(rodadas) {
    const box = el("div", "chave");
    rodadas.forEach(function (r, i) {
      const col = el("div", "rodada" + (i === rodadas.length - 1 && r.partidas.length === 1 ? " final" : ""));
      col.append(el("h4", null, r.nome + (r.horario ? " · " + r.horario : "")));
      r.partidas.forEach(function (p) {
        if (p.estado === "bye") return;
        const caixa = el("div", "partida");
        [p.a, p.b].forEach(function (nome) {
          const linha = el("div", "lado");
          if (!nome) linha.classList.add("vazio");
          else if (p.vencedor === nome) linha.classList.add("ganhou");
          else if (p.vencedor) linha.classList.add("perdeu");
          linha.append(el("span", "nome", nome || "a definir"));
          if (nome && p.vencedor === nome && p.placar) linha.append(el("span", "placar", p.placar));
          caixa.append(linha);
        });
        const textos = { aguardando: "em jogo / aguardando", confirmando: "confirmando resultado",
                         contestado: "contestado · Staff analisando" };
        if (p.estado !== "fim" && textos[p.estado]) {
          caixa.append(el("div", "estado " + p.estado, "#" + p.num + " · " + textos[p.estado]));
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
    card.append(el("p", null, c.nome + " · " + c.modo + " · " + fmt(c.inicio).replace(/ às .*/, "")));
    card.append(el("p", "premio-mini", c.premio));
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
    const cs = Array.isArray(dados.campeonatos) ? dados.campeonatos : [];
    const por = function (st) { return cs.filter(function (c) { return st.indexOf(c.status) >= 0; }); };
    const crescente = function (a, b) { return String(a.inicio).localeCompare(String(b.inicio)); };

    const abertos = por(["inscricoes"]).sort(crescente);
    const breve = por(["agendado", "fechado"]).sort(crescente);
    const vivos = por(["andamento"]);
    const fim = por(["finalizado"]).filter(function (c) { return c.campeao; });

    // destaque: o próximo com inscrição aberta; senão o próximo agendado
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
    estado.textContent = vivos.length
      ? "Nenhum campeonato com inscrição agora. Veja o que está rolando abaixo!"
      : "Nenhum campeonato marcado no momento. Entre no Discord para ser avisado do próximo!";

    document.getElementById("n-camps").textContent = cs.length;
    document.getElementById("n-times").textContent =
      cs.reduce(function (s, c) { return s + (Number(c.inscritos) || 0); }, 0);

    const conv = linkSeguro(dados.convite);
    if (conv) document.querySelectorAll("[data-discord]").forEach(function (a) { a.href = conv; });
    document.getElementById("atualizado").textContent =
      data(dados.atualizado) ? "atualizado " + fmt(dados.atualizado) : "";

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
  window.addEventListener("scroll", function () {
    topo.classList.toggle("rolou", window.scrollY > 10);
  }, { passive: true });

  async function carregar() {
    try {
      const r = await fetch("data.json?t=" + Date.now(), { cache: "no-store", credentials: "omit" });
      if (!r.ok) throw new Error(r.status);
      const novo = await r.json();
      if (!novo || typeof novo !== "object") throw new Error("formato");
      dados = novo;
      desenhar();
    } catch (e) {
      if (!dados) {
        document.getElementById("estado").textContent =
          "Não deu para carregar os campeonatos agora. Tente de novo em instantes.";
      }
    }
  }

  carregar();
  setInterval(carregar, 60 * 1000);
  setInterval(tique, 1000);
})();
