"use strict";
// Site da Coxstaa Community: lê data.json (enviado pelo bot) e monta a página.
// Tudo é criado com textContent: nada do arquivo vira HTML.

(function () {
  const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const ATUALIZAR_A_CADA = 60 * 1000;
  let dados = null;

  function el(tag, cls, texto) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto !== undefined && texto !== null) e.textContent = String(texto);
    return e;
  }

  // Só aceita links do Discord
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

  // Mostra sempre no horário de Brasília (UTC-3), seja onde for que a pessoa estiver
  function fmt(iso) {
    const d = data(iso);
    if (!d) return "—";
    const br = new Date(d.getTime() - 3 * 3600 * 1000);
    const dd = String(br.getUTCDate()).padStart(2, "0");
    const mm = String(br.getUTCMonth() + 1).padStart(2, "0");
    const hh = String(br.getUTCHours()).padStart(2, "0");
    const mi = String(br.getUTCMinutes()).padStart(2, "0");
    return DIAS[br.getUTCDay()] + " " + dd + "/" + mm + " às " + hh + ":" + mi;
  }

  function falta(iso) {
    const d = data(iso);
    if (!d) return "";
    let s = Math.floor((d - Date.now()) / 1000);
    if (s <= 0) return "agora";
    const dias = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60);
    if (dias > 0) return dias + "d " + h + "h";
    if (h > 0) return h + "h " + m + "min";
    return m + "min";
  }

  function brl(v) {
    const n = Number(v) || 0;
    if (n <= 0) return "Grátis";
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) + " por time";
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

  function cartao(c) {
    const card = el("article", "cartao");
    const cab = el("div", "cab");
    cab.append(el("h3", null, c.nome), el("span", "modo", c.modo));
    card.append(cab);

    const pr = el("p", "premio", "Prêmio");
    pr.append(el("b", null, c.premio || "—"));
    card.append(pr);

    const dl = el("dl", "infos");
    info(dl, "Inscrição", brl(c.taxa));
    info(dl, "Formato", "Melhor de " + c.md + " · final MD" + c.md_final);
    if (c.status === "agendado") info(dl, "Inscrições abrem", fmt(c.abre));
    if (c.status === "inscricoes") info(dl, "Inscrições até", fmt(c.fecha));
    info(dl, "Início", fmt(c.inicio));
    card.append(dl);

    if (["agendado", "inscricoes", "fechado"].indexOf(c.status) >= 0) {
      const vagas = el("div", "vagas");
      vagas.append(el("span", null, c.inscritos + " de " + c.vagas + " times"),
                   el("span", null, Math.max(0, c.vagas - c.inscritos) + " vaga(s)"));
      const barra = el("div", "barra");
      const fill = el("span");
      fill.style.width = Math.min(100, c.vagas ? (100 * c.inscritos / c.vagas) : 0) + "%";
      barra.append(fill);
      card.append(vagas, barra);
    }

    let alvo = null, texto = "";
    if (c.status === "agendado") { alvo = c.abre; texto = "Inscrições abrem em "; }
    else if (c.status === "inscricoes") { alvo = c.fecha; texto = "Inscrições fecham em "; }
    else if (c.status === "fechado") { alvo = c.inicio; texto = "Começa em "; }
    if (alvo) {
      const p = el("p", "contagem");
      p.dataset.alvo = alvo;
      p.dataset.texto = texto;
      p.textContent = texto + falta(alvo);
      card.append(p);
    }

    if (c.campeao) {
      const ch = el("div", "campeao");
      ch.append(el("small", null, "👑 CAMPEÃO"), document.createTextNode(c.campeao));
      card.append(ch);
    }

    if (c.status === "inscricoes") {
      const b = botao(c.inscricao, "Inscrever no Discord", "btn-insc") ||
                botao(dados.convite, "Inscrever no Discord", "btn-insc");
      if (b) card.append(b);
    } else if (c.status === "agendado") {
      const b = botao(dados.convite, "Entrar no Discord para ser avisado", "btn-sec");
      if (b) card.append(b);
    }

    if (c.times && c.times.length && c.status !== "finalizado") {
      const det = el("details");
      det.append(el("summary", null, "Times confirmados (" + c.times.length + ")"));
      const ul = el("ul", "times");
      c.times.forEach(function (t) { ul.append(el("li", null, t)); });
      det.append(ul);
      card.append(det);
    }

    if (c.chave && c.chave.length) {
      const det = el("details");
      if (c.status === "andamento") det.open = true;
      det.append(el("summary", null, c.status === "andamento" ? "Chave ao vivo" : "Ver chave"));
      det.append(chave(c.chave));
      card.append(det);
    }
    return card;
  }

  function chave(rodadas) {
    const box = el("div", "chave");
    rodadas.forEach(function (r) {
      const col = el("div", "rodada");
      col.append(el("h4", null, r.nome + (r.horario ? " · " + r.horario : "")));
      r.partidas.forEach(function (p) {
        if (p.estado === "bye") return;
        const box2 = el("div", "partida");
        [["a", p.a], ["b", p.b]].forEach(function (par) {
          const nome = par[1];
          const linha = el("div", "lado");
          if (!nome) linha.classList.add("vazio");
          if (nome && p.vencedor === nome) linha.classList.add("ganhou");
          linha.append(el("span", "nome", nome || "a definir"));
          if (nome && p.vencedor === nome && p.placar) linha.append(el("span", null, p.placar));
          box2.append(linha);
        });
        const textos = { aguardando: "em jogo / aguardando", confirmando: "resultado sendo confirmado",
                         contestado: "contestado – Staff analisando" };
        if (p.estado !== "fim" && textos[p.estado]) {
          box2.append(el("div", "estado " + p.estado, "#" + p.num + " · " + textos[p.estado]));
        }
        col.append(box2);
      });
      box.append(col);
    });
    return box;
  }

  function preencher(id, secId, lista, larga) {
    const alvo = document.getElementById(id);
    const sec = document.getElementById(secId);
    alvo.replaceChildren();
    alvo.classList.toggle("larga", !!larga);
    lista.forEach(function (c) { alvo.append(cartao(c)); });
    sec.hidden = lista.length === 0;
  }

  function desenhar() {
    const cs = Array.isArray(dados.campeonatos) ? dados.campeonatos : [];
    const por = function (st) { return cs.filter(function (c) { return st.indexOf(c.status) >= 0; }); };
    const crescente = function (a, b) { return String(a.inicio).localeCompare(String(b.inicio)); };
    preencher("lista-andamento", "sec-andamento", por(["andamento"]), true);
    preencher("lista-abertos", "sec-abertos", por(["inscricoes"]).sort(crescente));
    preencher("lista-breve", "sec-breve", por(["agendado", "fechado"]).sort(crescente));
    preencher("lista-fim", "sec-fim", por(["finalizado"]).slice(0, 6));

    const estado = document.getElementById("estado");
    estado.hidden = cs.length > 0;
    estado.textContent = "Nenhum campeonato no momento. Entre no Discord para ser avisado do próximo!";

    const conv = linkSeguro(dados.convite);
    if (conv) document.getElementById("link-discord").href = conv;
    const at = data(dados.atualizado);
    document.getElementById("atualizado").textContent = at ? "atualizado " + fmt(dados.atualizado) : "";
  }

  function contagens() {
    document.querySelectorAll(".contagem").forEach(function (p) {
      p.textContent = p.dataset.texto + falta(p.dataset.alvo);
    });
  }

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
  setInterval(carregar, ATUALIZAR_A_CADA);
  setInterval(contagens, 30 * 1000);
})();
