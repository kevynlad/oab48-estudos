/* =========================================================================
   OAB 48 — Módulo 3: Raio-X Estatístico e Legislação
   Ranking de incidência (38º–47º EOU) • Curva ABC • subtemas • checklist de leis
   ========================================================================= */

(function (global) {
  "use strict";

  var S = global.OAB_Store;
  var EST = global.OAB_ESTATISTICA;
  var sel = "civil";
  var filtro = "todos";      // todos | A | B | C
  var busca = "";

  function esc(s) {
    var A = String.fromCharCode(38), L = String.fromCharCode(60), G = String.fromCharCode(62), Q = String.fromCharCode(34);
    var t = String(s == null ? "" : s);
    t = t.split(A).join(A + "amp;");
    t = t.split(L).join(A + "lt;");
    t = t.split(G).join(A + "gt;");
    t = t.split(Q).join(A + "quot;");
    return t;
  }

  function perfil() { return S.perfil(); }

  function disciplinasVisiveis() {
    return global.OAB_DISCIPLINAS.filter(function (d) { return perfil().etica || !d.opcional; });
  }

  function assuntosDe(id) {
    var arr = EST.disciplinas[id] || [];
    if (filtro !== "todos") arr = arr.filter(function (a) { return a.faixa === filtro; });
    if (busca) {
      var q = busca.toLowerCase();
      arr = arr.filter(function (a) {
        return a.nome.toLowerCase().indexOf(q) >= 0 ||
          a.subtemas.some(function (s) { return s.toLowerCase().indexOf(q) >= 0; }) ||
          a.leis.some(function (s) { return s.toLowerCase().indexOf(q) >= 0; });
      });
    }
    return arr.slice().sort(function (a, b) { return b.freq - a.freq; });
  }

  function totalDe(arr) { return arr.reduce(function (s, a) { return s + a.freq; }, 0); }

  function leisLidas(disc, ass) {
    var p = S.progresso("lei");
    return ass.leis.filter(function (_, i) { return p[disc + "|" + ass.id + "|" + i]; }).length;
  }

  /* ------------------------------------------------------------------ */
  function render() {
    var root = document.getElementById("raiox-root");
    if (!root) return;

    var vis = disciplinasVisiveis();
    var comEtica = perfil().etica;
    var questoesEscopo = global.OAB_NUCLEO.reduce(function (s, d) { return s + d.questoes; }, 0) + (comEtica ? 8 : 0);
    var totalAud = 0, faixaACount = 0, assuntosTotal = 0, leisTotal = 0;
    vis.forEach(function (d) {
      var arr = EST.disciplinas[d.id] || [];
      arr.forEach(function (a) {
        totalAud += a.freq; assuntosTotal++;
        if (a.faixa === "A") faixaACount++;
        leisTotal += a.leis.length;
      });
    });

    var html = "";

    /* topo */
    html += '<div class="hero hero-sm">';
    html += '<div class="hero-main">';
    html += '<span class="hero-kicker">Etapa 1 — Auditoria estatística</span>';
    html += '<h1 class="rx-title">Raio-X das últimas 10 provas</h1>';
    html += '<p class="hero-sub">38º a 47º EOU · taxonomia de 4 níveis (disciplina → assunto → subtema → base normativa) · curva ABC governando a seleção de aulas e o tempo de estudo.</p>';
    html += '</div></div>';

    if (EST.auditavel) {
      html += '<div class="alert alert-atencao"><strong>Números em modo preliminar.</strong> ' +
        esc(EST.fonte) +
        '. A estrutura (assuntos, subtemas, leis e faixas) é definitiva; basta substituir <code>freq</code> em <code>data/estatistica.js</code> assim que as 800 questões oficiais forem tabuladas (Fase 1 do plano de execução).</div>';
    }

    html += '<div class="statrow">';
    html += st('Questões por prova', questoesEscopo + ' de 80', Math.round(questoesEscopo / 80 * 100) + '% da prova coberta');
    html += st('Assuntos mapeados', String(assuntosTotal), faixaACount + ' de Faixa A (núcleo)');
    html += st('Questões auditadas', String(totalAud), EST.auditoria.provas + ' (' + EST.auditoria.totalQuestoes + ' no total)');
    html += st('Dispositivos normativos', String(leisTotal), 'pontos de legislação destacada');
    html += '</div>';

    /* controles */
    html += '<div class="toolbar">';
    html += '<div class="seg" role="tablist">';
    [["todos", "Todas"], ["A", "Faixa A"], ["B", "Faixa B"], ["C", "Faixa C"]].forEach(function (f) {
      html += '<button class="seg-b' + (filtro === f[0] ? ' on' : '') + '" data-filtro="' + f[0] + '">' + f[1] + '</button>';
    });
    html += '</div>';
    html += '<input type="search" id="rx-busca" placeholder="Buscar assunto, subtema ou artigo de lei…" value="' + esc(busca) + '">';
    html += '<label class="switch"><input type="checkbox" id="rx-etica"' + (comEtica ? ' checked' : '') + '><span></span>Incluir Ética</label>';
    html += '</div>';

    /* corpo */
    html += '<div class="rx-grid">';

    /* lista de disciplinas */
    html += '<aside class="rx-list">';
    vis.forEach(function (d) {
      var arr = EST.disciplinas[d.id] || [];
      var soma = totalDe(arr);
      html += '<button class="rx-item' + (sel === d.id ? ' on' : '') + '" data-disc="' + d.id + '">';
      html += '<span class="dot" style="background:' + d.cor + '"></span>';
      html += '<span class="rx-item-main">';
      html += '<span class="rx-item-n">' + esc(d.nome) + (d.opcional ? ' <i class="tag">opcional</i>' : '') + '</span>';
      html += '<span class="rx-item-s">' + d.questoes + ' quest./prova · ' + arr.length + ' assuntos · ' + soma + ' questões em 10 provas</span>';
      html += '</span>';
      html += '<span class="rx-item-arr">›</span>';
      html += '</button>';
    });
    html += '</aside>';

    /* detalhe */
    var d = global.OAB_DISCIPLINAS.filter(function (x) { return x.id === sel; })[0] || vis[0];
    var arr = assuntosDe(d.id);
    var max = arr.length ? arr[0].freq : 1;

    html += '<section class="rx-detail">';
    html += '<header class="rx-head">';
    html += '<span class="dot dot-lg" style="background:' + d.cor + '"></span>';
    html += '<div><h2>' + esc(d.nome) + '</h2>';
    html += '<p class="muted">' + d.questoes + ' questões por prova · eixos prioritários: ' + esc(d.eixos.join(' · ')) + '</p></div>';
    html += '</header>';

    html += '<div class="chips">' + d.legislacao.map(function (l) { return '<span class="chip chip-lei">' + esc(l) + '</span>'; }).join('') + '</div>';

    html += '<h4 class="rx-sub">Ranking de incidência — ' + esc(EST.auditoria.provas) + '</h4>';

    if (!arr.length) {
      html += '<div class="empty"><p>Nenhum assunto corresponde ao filtro atual.</p></div>';
    } else {
      html += '<ol class="rank">';
      arr.forEach(function (a, i) {
        var pctBar = Math.round((a.freq / max) * 100);
        var dentro = d.questoes * 10 ? Math.round(a.freq / (d.questoes * 10) * 100) : 0;
        html += '<li class="rank-i" data-ass="' + a.id + '">';
        html += '<div class="rank-top">';
        html += '<span class="rank-pos">' + (i + 1) + '</span>';
        html += '<span class="rank-nome">' + esc(a.nome) + '</span>';
        html += '<span class="faixa faixa-' + a.faixa + '">Faixa ' + a.faixa + '</span>';
        html += '<span class="rank-num"><b>' + a.freq + '</b> questões · ' + dentro + '% da matéria</span>';
        html += '<span class="chev">⌄</span>';
        html += '</div>';
        html += '<div class="bar"><i style="width:' + pctBar + '%;background:' + d.cor + '"></i></div>';
        html += '<div class="rank-body">';
        html += '<div class="cols">';
        html += '<div><h5>Subtemas rastreados</h5><ul class="lista">' + a.subtemas.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>';
        html += '<div><h5>Legislação destacada</h5><ul class="checklist checklist-sm">';
        a.leis.forEach(function (l, k) {
          var p = S.progresso("lei");
          var on = !!p[d.id + "|" + a.id + "|" + k];
          html += '<li class="check' + (on ? ' on' : '') + '"><label><input type="checkbox" data-lei="' + d.id + '|' + a.id + '|' + k + '"' + (on ? ' checked' : '') + '><span class="box"></span><span class="txt">' + esc(l) + '</span></label></li>';
        });
        html += '</ul>';
        html += '<p class="muted small">' + leisLidas(d.id, a) + ' de ' + a.leis.length + ' pontos lidos</p>';
        html += '</div></div>';
        html += '<button class="btn btn-ghost btn-sm" data-add="' + esc(a.nome) + '" data-disc="' + d.id + '">Marcar como revisado</button>';
        html += '</div>';
        html += '</li>';
      });
      html += '</ol>';
    }

    html += '<p class="muted small">Faixa A = núcleo obrigatório (aulas integrais + lei seca completa). Faixa B = reforço estratégico (aula selecionada + bateria de 10 questões). Faixa C = estudo residual, apenas se houver tempo excedente.</p>';
    html += '</section></div>';

    root.innerHTML = html;
    bind(root);
  }

  function st(t, v, s) {
    return '<div class="stat"><span class="stat-t">' + esc(t) + '</span><span class="stat-v">' + esc(v) + '</span><span class="stat-s">' + esc(s) + '</span></div>';
  }

  function bind(root) {
    root.querySelectorAll("[data-disc]").forEach(function (b) {
      if (b.tagName !== "BUTTON") return;
      b.addEventListener("click", function () { sel = b.getAttribute("data-disc"); render(); });
    });
    root.querySelectorAll("[data-filtro]").forEach(function (b) {
      b.addEventListener("click", function () { filtro = b.getAttribute("data-filtro"); render(); });
    });
    var busca_ = root.querySelector("#rx-busca");
    if (busca_) {
      busca_.addEventListener("input", function () {
        busca = busca_.value.trim();
        render();
        var el = document.querySelector("#rx-busca");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    var et = root.querySelector("#rx-etica");
    if (et) et.addEventListener("change", function () {
      var p = perfil(); p.etica = et.checked; S.setPerfil(p);
      if (!et.checked && sel === "etica") sel = "civil";
      render();
    });

    root.querySelectorAll(".rank-i").forEach(function (li) {
      li.querySelector(".rank-top").addEventListener("click", function () { li.classList.toggle("open"); });
    });

    root.querySelectorAll("[data-lei]").forEach(function (c) {
      c.addEventListener("change", function (e) {
        e.stopPropagation();
        var p = S.progresso("lei");
        p[c.getAttribute("data-lei")] = c.checked;
        S.set("progresso.lei", p);
        render();
      });
    });
  }

  global.OAB_RaioX = { render: render, setDisc: function (id) { sel = id; render(); } };
})(window);
